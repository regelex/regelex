from __future__ import annotations

import hashlib
import hmac
import time

DEFAULT_TOLERANCE_SECONDS = 300


def sign_webhook_payload(
    raw_body: bytes | str, secret: str, *, timestamp: int | None = None
) -> str:
    """Compute a `X-Regelex-Signature` header (`t=<unix_ts>,v1=<hex_hmac_sha256>`)."""
    body_bytes = raw_body.encode("utf-8") if isinstance(raw_body, str) else raw_body
    ts = int(time.time()) if timestamp is None else int(timestamp)
    signed = f"{ts}.".encode("ascii") + body_bytes
    digest = hmac.new(secret.encode("utf-8"), signed, hashlib.sha256).hexdigest()
    return f"t={ts},v1={digest}"


def verify_webhook_signature(
    raw_body: bytes | str,
    signature_header: str,
    secret: str,
    *,
    tolerance_seconds: int = DEFAULT_TOLERANCE_SECONDS,
    now: int | None = None,
) -> bool:
    """Check an `X-Regelex-Signature` header against the raw request body."""
    if not signature_header or not secret:
        return False
    body_bytes = raw_body.encode("utf-8") if isinstance(raw_body, str) else raw_body
    ts_raw: str | None = None
    signatures: list[str] = []
    for segment in signature_header.split(","):
        key, sep, value = segment.strip().partition("=")
        if not sep:
            continue
        cleaned = value.strip()
        if key == "t":
            ts_raw = cleaned
        elif key == "v1" and cleaned:
            signatures.append(cleaned.lower())
    if not ts_raw or not ts_raw.isdigit() or not signatures:
        return False
    ts = int(ts_raw)
    current_ts = int(time.time()) if now is None else int(now)
    if tolerance_seconds >= 0 and abs(current_ts - ts) > tolerance_seconds:
        return False
    expected = sign_webhook_payload(body_bytes, secret, timestamp=ts).split("v1=", 1)[1]
    return any(hmac.compare_digest(expected, candidate) for candidate in signatures)
