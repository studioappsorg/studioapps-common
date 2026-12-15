"""Recovery codes: 10 one-use codes for when the phone with the authenticator app is lost.
They're shown once; only their hashes are kept."""

from __future__ import annotations

import hashlib
import hmac
import secrets

COUNT = 10
_ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789"  # no 0/o, 1/l/i to misread


def generate(count: int = COUNT) -> list[str]:
    """New codes like `k7mq-9xw2`, to show the person once."""
    return [
        "-".join("".join(secrets.choice(_ALPHABET) for _ in range(4)) for _ in range(2)) for _ in range(count)
    ]


def normalise(code: str) -> str:
    return "".join(ch for ch in code.lower() if ch in _ALPHABET)


def hash_code(code: str) -> str:
    return hashlib.sha256(normalise(code).encode()).hexdigest()


def match(code: str, hashes: list[str]) -> int | None:
    """Which of the stored hashes this code is (its index), or None. Mark it used after."""
    wanted = hash_code(code)
    if not normalise(code):
        return None
    found = None
    for i, stored in enumerate(hashes):
        if hmac.compare_digest(stored, wanted):
            found = i
    return found
