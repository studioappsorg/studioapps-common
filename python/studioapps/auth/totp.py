"""Authenticator-app codes (TOTP, RFC 6238): 6 digits, a new one every 30 seconds, SHA-1, which
is what Google Authenticator, 1Password, Authy and the rest expect."""

from __future__ import annotations

import base64
import hashlib
import hmac
import secrets
import struct
import time
from urllib.parse import quote, urlencode

DIGITS = 6
PERIOD = 30
WINDOW = 1
"""Codes from one step either side are accepted, for clocks a little out."""


def new_secret() -> str:
    """A random 160-bit secret, in base32 without padding (what people type in by hand)."""
    return base64.b32encode(secrets.token_bytes(20)).decode().rstrip("=")


def _key(secret: str) -> bytes:
    cleaned = secret.replace(" ", "").upper()
    return base64.b32decode(cleaned + "=" * (-len(cleaned) % 8))


def code_at(secret: str, step: int) -> str:
    digest = hmac.new(_key(secret), struct.pack(">Q", step), hashlib.sha1).digest()
    offset = digest[-1] & 0x0F
    number = struct.unpack(">I", digest[offset : offset + 4])[0] & 0x7FFFFFFF
    return str(number % 10**DIGITS).zfill(DIGITS)


def step_now(at: float | None = None) -> int:
    return int((time.time() if at is None else at) // PERIOD)


def verify(secret: str, code: str, *, last_step: int | None = None, at: float | None = None) -> int | None:
    """The time step the code belongs to, or None if it's wrong. A step at or before `last_step`
    (the last code used) is refused, so a code seen over someone's shoulder can't be used again.
    Store the returned step as the new `last_step`."""
    typed = "".join(ch for ch in code if ch.isdigit())
    if len(typed) != DIGITS:
        return None
    now = step_now(at)
    for step in range(now - WINDOW, now + WINDOW + 1):
        if last_step is not None and step <= last_step:
            continue
        if hmac.compare_digest(code_at(secret, step), typed):
            return step
    return None


def address(secret: str, account: str, issuer: str) -> str:
    """The `otpauth://` address an authenticator app reads from the QR code."""
    label = quote(f"{issuer}:{account}", safe="@:")
    query = urlencode(
        {"secret": secret, "issuer": issuer, "algorithm": "SHA1", "digits": DIGITS, "period": PERIOD}
    )
    return f"otpauth://totp/{label}?{query}"


def qr_svg(text: str) -> str:
    """The QR code as an SVG, to put straight into a page. Needs the `auth` extra (segno)."""
    import segno

    svg: str = segno.make(text, error="m").svg_inline(scale=4, border=2, dark="#000", light="#fff")
    return svg


def grouped(secret: str) -> str:
    """The secret in groups of four, for typing in by hand."""
    return " ".join(secret[i : i + 4] for i in range(0, len(secret), 4))
