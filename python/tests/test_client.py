import asyncio
import json

import httpx
import pytest

from regelex import (
    AsyncRegelex,
    Regelex,
    RegelexError,
    sign_webhook_payload,
    verify_webhook_signature,
)


def answer(seen):
    def handler(request):
        seen.append(request)
        path = request.url.raw_path.decode()
        if len(seen) == 1:
            return httpx.Response(429, headers={"Retry-After": "0"})
        if "changes.ndjson" in path:
            is_last = "cursor=c2" in path
            headers = {
                "X-Regelex-Has-More": "false" if is_last else "true",
                "X-Regelex-Next-Cursor": "c2",
            }
            text = json.dumps({"id": 2 if is_last else 1}) + "\n"
            return httpx.Response(200, headers=headers, text=text)
        if "missing" in path:
            return httpx.Response(404, json={"error": "No such act", "code": "not_found"})
        return httpx.Response(200, json={"path": path})

    return handler


def test_sync():
    seen = []
    with Regelex("key", transport=httpx.MockTransport(answer(seen))) as client:
        path = client.get_text("32016R0679", address="art_17")["path"]
        assert path == "/api/v1/text?celex=32016R0679&address=art_17"
        assert len(seen) == 2
        assert seen[0].headers["authorization"] == "Bearer key"
        assert client.get_vote("a/b")["path"] == "/api/v1/votes/a%2Fb"
        assert [event["id"] for event in client.iter_changes()] == [1, 2]
        with pytest.raises(RegelexError) as error:
            client.get_act("missing")
        assert (error.value.status, error.value.code) == (404, "not_found")


def test_dropped_connection_is_retried_and_timeout_is_not():
    calls = []

    def handler(request):
        calls.append(request)
        if "status" in request.url.path and len(calls) == 1:
            raise httpx.ConnectError("reset")
        if "status" in request.url.path:
            return httpx.Response(200, json={"ok": True})
        raise httpx.ReadTimeout("slow")

    with Regelex(transport=httpx.MockTransport(handler)) as client:
        assert client.get_status() == {"ok": True}
        with pytest.raises(RegelexError, match="timed out") as error:
            client.get_act("32016R0679")
    assert (error.value.status, len(calls)) == (0, 3)


def test_async():
    async def run():
        async with AsyncRegelex(transport=httpx.MockTransport(answer([]))) as client:
            assert (await client.get_status())["path"] == "/api/v1/status"
            assert [event["id"] async for event in client.iter_changes()] == [1, 2]

    asyncio.run(run())


def test_webhook():
    header = sign_webhook_payload("{}", "secret", timestamp=1000)
    assert verify_webhook_signature("{}", header, "secret", now=1000)
    assert not verify_webhook_signature("{ }", header, "secret", now=1000)
    assert not verify_webhook_signature("{}", header, "secret", now=9000)
