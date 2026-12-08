"""Who's let in behind StudioHub."""

from __future__ import annotations

import base64
import json
import logging
import time
from typing import Any

import pytest
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from cryptography.hazmat.primitives.serialization import Encoding, PublicFormat
from fastapi import FastAPI
from fastapi.testclient import TestClient

from studioapps import hub
from studioapps.common.problems import ProblemError, Problems

PRIVATE = Ed25519PrivateKey.generate()


def b64(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).decode().rstrip("=")


def part(value: object) -> str:
    return b64(json.dumps(value).encode())


def token(header: object = None, key: Ed25519PrivateKey = PRIVATE, **claims: Any) -> str:
    body = {"aud": "contact", "exp": int(time.time()) + 60, **claims}
    signed = f"{part(header or {'alg': 'EdDSA', 'kid': 'kid_1'})}.{part(body)}"
    return f"{signed}.{b64(key.sign(signed.encode()))}"


class Hub:
    def __init__(self) -> None:
        self.asked = 0

    def __call__(self, url: str) -> dict[str, Any]:
        assert url == "http://hub/.well-known/jwks.json"
        self.asked += 1
        x = PRIVATE.public_key().public_bytes(Encoding.Raw, PublicFormat.Raw)
        return {
            "keys": [
                {"kid": "kid_1", "kty": "OKP", "crv": "Ed25519", "x": b64(x)},
                {"kid": "r", "kty": "RSA"},
            ]
        }


def keys() -> hub.HubKeys:
    return hub.HubKeys("http://hub", "contact", Hub())


def test_a_good_token() -> None:
    mine = keys()
    assert mine.verify(token(sub="hub"))["sub"] == "hub"
    mine.verify(token())
    assert mine.fetch.asked == 1  # type: ignore[attr-defined]


@pytest.mark.parametrize(
    ("bad", "why"),
    [
        (token(aud="ledger"), "another app"),
        (token(aud=None), "another app"),
        (token(aud=["contact"]), "another app"),
        (token(exp=int(time.time()) - 10), "Expired"),
        (token(exp=None), "Expired"),
        (token(exp="9999999999"), "Expired"),
        (token(key=Ed25519PrivateKey.generate()), "Bad signature"),
        (token({"alg": "none", "kid": "kid_1"}), "Unknown"),
        (token({"alg": "HS256", "kid": "kid_1"}), "Unknown"),
        (token({"alg": "EdDSA", "kid": "kid_2"}), "Unknown"),
        (token({"alg": "EdDSA"}), "Unknown"),
        (token(["EdDSA"]), "Not a"),
        (token().rsplit(".", 1)[0] + ".", "Bad signature"),
        (token().rsplit(".", 1)[0] + ".a", "Not a"),
        (f"{part({'alg': 'EdDSA', 'kid': 'kid_1'})}.{part([])}.AAAA", "Not a"),
        ("", "Not a"),
        ("a.b.c", "Not a"),
        ("é.é.é", "Not a"),
        (".." , "Not a"),
    ],
)  # fmt: skip
def test_bad_tokens(bad: str, why: str) -> None:
    with pytest.raises(ProblemError) as refused:
        keys().verify(bad)
    assert refused.value.status == 401 and why in refused.value.title


def test_a_changed_token() -> None:
    head, _, signature = token().split(".")
    with pytest.raises(ProblemError, match="Bad signature"):
        keys().verify(f"{head}.{part({'aud': 'contact', 'exp': int(time.time()) + 999})}.{signature}")


def test_keys_are_asked_for_again_at_most_once_a_minute(monkeypatch: pytest.MonkeyPatch) -> None:
    clock = [0.5]  # just started: monotonic() counts from boot
    monkeypatch.setattr(hub.time, "monotonic", lambda: clock[0])
    mine = keys()
    for _ in range(3):
        assert mine.key("kid_new") is None
    assert mine.fetch.asked == 1  # type: ignore[attr-defined]
    clock[0] = 61
    mine.key("kid_new")
    assert mine.fetch.asked == 2  # type: ignore[attr-defined]


def test_the_hub_being_away_is_a_401_not_a_crash() -> None:
    def away(url: str) -> dict[str, Any]:
        raise OSError("away")

    with pytest.raises(ProblemError, match="Unknown"):
        hub.HubKeys("http://hub", "contact", away).verify(token())


def test_an_app_must_say_who_it_is() -> None:
    with pytest.raises(ValueError):
        hub.HubKeys("http://hub", "")


def test_only_the_gateway() -> None:
    app = FastAPI()

    @app.get("/{rest:path}")
    def anything(rest: str) -> str:
        return rest

    problems = Problems("https://x/", logging.getLogger("test"))
    walled = hub.GatewayOnly(app, "Contact", ["10.0.0.2"], problems, ["/contact/api/v1/health"])
    inside = TestClient(walled, client=("10.0.0.2", 1))
    outside = TestClient(walled, client=("10.0.0.3", 1), headers={"X-Forwarded-For": "10.0.0.2"})
    assert inside.get("/contact/people").status_code == 200
    refused = outside.get("/contact/people")
    assert refused.status_code == 403 and refused.json()["type"] == "https://x/not-through-gateway"
    for path in ("/_studio/health", "/contact/api/v1/health"):
        assert outside.get(path).status_code == 200
    for path in ("/_studiox", "/contact/_studio/health", "/contact/api/v1/health/x", "/"):
        assert outside.get(path).status_code == 403


def test_report_started(monkeypatch: pytest.MonkeyPatch) -> None:
    asked: list[Any] = []

    class Answer:
        def __enter__(self) -> Answer:
            return self

        def __exit__(self, *_: object) -> None: ...

        def read(self) -> bytes:
            return b""

    def open_(request: Any, timeout: int) -> Answer:
        asked.append(request)
        if len(asked) == 1:
            raise OSError("not yet")
        return Answer()

    monkeypatch.setattr(hub.urllib.request, "urlopen", open_)
    hub.report_started("contact", "1.2.3", "http://hub", "shc_x", wait=0)
    assert len(asked) == 2 and asked[1].full_url == "http://hub/_hub/api/apps/contact/events"
    assert json.loads(asked[1].data)["payload"] == {"version": "1.2.3"}
    assert asked[1].headers["Authorization"] == "Bearer shc_x"
    hub.report_started("contact", "1.2.3", "http://hub", "")
    assert len(asked) == 2
