from __future__ import annotations

import asyncio
import json
import os
import re
import time
from collections.abc import AsyncIterator, Iterator
from importlib.metadata import version
from typing import Any
from urllib.parse import quote

import httpx

from regelex._operations import AsyncOperations, Operations

BASE_URL = "https://regelex.com"
MAX_WAIT_SECONDS = 30.0
RETRYABLE = frozenset({429, 502, 503, 504})


class RegelexError(Exception):
    """The API answered with an error. `body` is its whole answer."""

    def __init__(self, status: int, body: dict[str, Any]) -> None:
        super().__init__(body.get("error") or f"HTTP {status}")
        self.status = status
        self.body = body
        self.code = body.get("code")


def _options(api_key: str | None, base_url: str, timeout: float) -> dict[str, Any]:
    headers = {"User-Agent": f"regelex-python/{version('regelex')}"}
    if api_key := api_key or os.environ.get("REGELEX_API_KEY"):
        headers["Authorization"] = f"Bearer {api_key}"
    return {"base_url": base_url, "timeout": timeout, "headers": headers}


def _request(path: str, params: dict[str, Any]) -> tuple[str, dict[str, Any]]:
    given = {name: value for name, value in params.items() if value is not None}
    url = re.sub(r"\{(\w+)\}", lambda match: quote(str(given.pop(match[1])), safe=""), path)
    return url, given


def _wait_seconds(response: httpx.Response, attempt: int) -> float:
    try:
        return min(max(float(response.headers["retry-after"]), 0.0), MAX_WAIT_SECONDS)
    except (KeyError, ValueError):
        return min(2.0**attempt, MAX_WAIT_SECONDS)


def _checked(response: httpx.Response) -> httpx.Response:
    if response.is_success:
        return response
    try:
        body = response.json()
    except ValueError:
        body = None
    raise RegelexError(response.status_code, body if isinstance(body, dict) else {})


def _next_cursor(response: httpx.Response) -> str | None:
    if response.headers.get("x-regelex-has-more") != "true":
        return None
    return response.headers.get("x-regelex-next-cursor")


class Regelex(Operations):
    def __init__(
        self,
        api_key: str | None = None,
        *,
        base_url: str = BASE_URL,
        timeout: float = 30.0,
        max_retries: int = 2,
        transport: httpx.BaseTransport | None = None,
    ) -> None:
        self._max_retries = max_retries
        self._http = httpx.Client(**_options(api_key, base_url, timeout), transport=transport)

    def close(self) -> None:
        self._http.close()

    def __enter__(self) -> Regelex:
        return self

    def __exit__(self, *_: object) -> None:
        self.close()

    def _send(self, path: str, params: dict[str, Any]) -> httpx.Response:
        url, query = _request(path, params)
        for attempt in range(self._max_retries):
            response = self._http.get(url, params=query)
            if response.status_code not in RETRYABLE:
                return _checked(response)
            time.sleep(_wait_seconds(response, attempt))
        return _checked(self._http.get(url, params=query))

    def _get(self, path: str, **params: Any) -> dict[str, Any]:
        return self._send(path, params).json()

    def _export(self, path: str, cursor_name: str, params: dict[str, Any]) -> Iterator[Any]:
        while True:
            response = self._send(path, params)
            yield from (json.loads(line) for line in response.text.split("\n") if line.strip())
            cursor = _next_cursor(response)
            if not cursor or cursor == params.get(cursor_name):
                return
            params[cursor_name] = cursor

    def iter_changes(
        self,
        *,
        since: str | None = None,
        kind: str | None = None,
        subject_kind: str | None = None,
        cursor: str | None = None,
    ) -> Iterator[dict[str, Any]]:
        """Changes to major EU acts and every act someone watches."""
        params = {"since": since, "kind": kind, "subject_kind": subject_kind, "cursor": cursor}
        return self._export("/api/v1/export/changes.ndjson", "cursor", params)

    def iter_national(
        self,
        *,
        country: str | None = None,
        updated_since: str | None = None,
        after: str | None = None,
    ) -> Iterator[dict[str, Any]]:
        """Every national act Regelex holds."""
        params = {"country": country, "updated_since": updated_since, "after": after}
        return self._export("/api/v1/export/national.ndjson", "after", params)


class AsyncRegelex(AsyncOperations):
    def __init__(
        self,
        api_key: str | None = None,
        *,
        base_url: str = BASE_URL,
        timeout: float = 30.0,
        max_retries: int = 2,
        transport: httpx.AsyncBaseTransport | None = None,
    ) -> None:
        self._max_retries = max_retries
        self._http = httpx.AsyncClient(**_options(api_key, base_url, timeout), transport=transport)

    async def close(self) -> None:
        await self._http.aclose()

    async def __aenter__(self) -> AsyncRegelex:
        return self

    async def __aexit__(self, *_: object) -> None:
        await self.close()

    async def _send(self, path: str, params: dict[str, Any]) -> httpx.Response:
        url, query = _request(path, params)
        for attempt in range(self._max_retries):
            response = await self._http.get(url, params=query)
            if response.status_code not in RETRYABLE:
                return _checked(response)
            await asyncio.sleep(_wait_seconds(response, attempt))
        return _checked(await self._http.get(url, params=query))

    async def _get(self, path: str, **params: Any) -> dict[str, Any]:
        return (await self._send(path, params)).json()

    async def _export(
        self, path: str, cursor_name: str, params: dict[str, Any]
    ) -> AsyncIterator[Any]:
        while True:
            response = await self._send(path, params)
            for line in response.text.split("\n"):
                if line.strip():
                    yield json.loads(line)
            cursor = _next_cursor(response)
            if not cursor or cursor == params.get(cursor_name):
                return
            params[cursor_name] = cursor

    def iter_changes(
        self,
        *,
        since: str | None = None,
        kind: str | None = None,
        subject_kind: str | None = None,
        cursor: str | None = None,
    ) -> AsyncIterator[dict[str, Any]]:
        """Changes to major EU acts and every act someone watches."""
        params = {"since": since, "kind": kind, "subject_kind": subject_kind, "cursor": cursor}
        return self._export("/api/v1/export/changes.ndjson", "cursor", params)

    def iter_national(
        self,
        *,
        country: str | None = None,
        updated_since: str | None = None,
        after: str | None = None,
    ) -> AsyncIterator[dict[str, Any]]:
        """Every national act Regelex holds."""
        params = {"country": country, "updated_since": updated_since, "after": after}
        return self._export("/api/v1/export/national.ndjson", "after", params)
