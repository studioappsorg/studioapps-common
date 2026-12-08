"""Running behind StudioHub: what's the same in every app, and has to be right in all of them.

- `GatewayOnly`: only StudioHub's gateway may say who someone is, so only it is let in.
- `HubKeys`: the hub's own calls carry a token it has signed (EdDSA); this checks them.
- `report_started`: tells the hub which version is running.
- `get_json`: asks the hub for something.

What an app does about accounts, people and roles is its own.
"""

from __future__ import annotations

import base64
import json
import logging
import time
import urllib.request
from collections.abc import Awaitable, Callable, Iterable, MutableMapping
from typing import Any

from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PublicKey

from studioapps.common.problems import ProblemError, Problems

log = logging.getLogger("studioapps.hub")

Scope = MutableMapping[str, Any]
ASGIApp = Callable[[Scope, Any, Any], Awaitable[None]]


def studio_path(path: str) -> bool:
    """One of the hub's own calls, which the gateway never lets a browser make."""
    return path == "/_studio" or path.startswith("/_studio/")


class GatewayOnly:
    """The outermost layer. Requests must come from the gateway, except the hub's own calls
    (which carry its signed token) and any `open_paths` (Docker's health check, from inside)."""

    def __init__(
        self,
        app: ASGIApp,
        name: str,
        gateway_ips: Iterable[str],
        problems: Problems,
        open_paths: Iterable[str] = (),
    ) -> None:
        self.app = app
        self.name = name
        self.gateway_ips = frozenset(gateway_ips)
        self.problems = problems
        self.open_paths = frozenset(open_paths)

    async def __call__(self, scope: Scope, receive: Any, send: Any) -> None:
        if scope["type"] not in ("http", "websocket"):
            return await self.app(scope, receive, send)
        path: str = scope.get("path", "")
        peer = (scope.get("client") or ("", 0))[0]
        if studio_path(path) or path in self.open_paths or peer in self.gateway_ips:
            return await self.app(scope, receive, send)
        if scope["type"] == "websocket":
            await send({"type": "websocket.close", "code": 1008})
            return None
        title, detail = f"Open {self.name} from StudioHub", f"{self.name} is behind StudioHub here."
        await self.problems.send(send, 403, "not-through-gateway", title, detail)
        return None


def get_json(url: str, credential: str = "") -> dict[str, Any]:
    headers = {"Accept": "application/json"}
    if credential:
        headers["Authorization"] = f"Bearer {credential}"
    request = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(request, timeout=10) as response:  # the hub's internal address
        data: dict[str, Any] = json.loads(response.read())
        return data


def _unb64(text: str) -> bytes:
    return base64.urlsafe_b64decode(text + "=" * (-len(text) % 4))


def _bad(why: str) -> ProblemError:
    return ProblemError(401, "bad-token", why)


class HubKeys:
    """The hub's public keys, fetched from its /.well-known/jwks.json and fetched again when a
    token names a key not seen yet (at most once a minute). `audience` is this app's slug."""

    def __init__(
        self, hub_url: str, audience: str, fetch: Callable[[str], dict[str, Any]] = get_json
    ) -> None:
        if not audience:
            raise ValueError("HubKeys needs the app's slug, or it would take another app's tokens")
        self.hub_url = hub_url
        self.audience = audience
        self.fetch = fetch
        self.keys: dict[str, Ed25519PublicKey] = {}
        self._fetched_at: float | None = None

    def key(self, kid: str) -> Ed25519PublicKey | None:
        due = self._fetched_at is None or time.monotonic() - self._fetched_at > 60
        if kid not in self.keys and due:
            self._fetched_at = time.monotonic()
            try:
                document = self.fetch(f"{self.hub_url}/.well-known/jwks.json")
                self.keys = {
                    k["kid"]: Ed25519PublicKey.from_public_bytes(_unb64(k["x"]))
                    for k in document.get("keys", [])
                    if k.get("kty") == "OKP" and k.get("crv") == "Ed25519"
                }
            except Exception:
                log.warning("Couldn't fetch StudioHub's keys from %s", self.hub_url, exc_info=True)
        return self.keys.get(kid)

    def verify(self, token: str) -> dict[str, Any]:
        """The token's claims. Anything wrong with it is a 401."""
        try:
            head, body, signed = token.split(".")
            header, claims = json.loads(_unb64(head)), json.loads(_unb64(body))
            signature = _unb64(signed)
        except (ValueError, RecursionError) as exc:
            raise _bad("Not a StudioHub token") from exc
        if not isinstance(header, dict) or not isinstance(claims, dict):
            raise _bad("Not a StudioHub token")
        key = self.key(str(header.get("kid", ""))) if header.get("alg") == "EdDSA" else None
        if key is None:
            raise _bad("Unknown signing key")
        try:
            key.verify(signature, f"{head}.{body}".encode())
        except InvalidSignature as exc:
            raise _bad("Bad signature") from exc
        if not isinstance(claims.get("exp"), int) or claims["exp"] < time.time() - 5:
            raise _bad("Expired token")
        if claims.get("aud") != self.audience:
            raise _bad("Token for another app")
        return claims


def report_started(
    slug: str, version: str, hub_url: str, credential: str, attempts: int = 12, wait: float = 5.0
) -> None:
    """Tell the hub which version is running (best effort). Freshly installed, the app starts
    before the hub has stored its credential, so it tries for a minute."""
    if not hub_url or not credential:
        return
    body = json.dumps({"type": "started", "payload": {"version": version}}).encode()
    for attempt in range(attempts):
        request = urllib.request.Request(
            f"{hub_url}/_hub/api/apps/{slug}/events",
            data=body,
            method="POST",
            headers={"Content-Type": "application/json", "Authorization": f"Bearer {credential}"},
        )
        try:
            with urllib.request.urlopen(request, timeout=10) as response:  # the hub's internal address
                response.read()
            return
        except (OSError, ValueError):
            if attempt + 1 < attempts:
                time.sleep(wait)
    log.info("Couldn't tell StudioHub this version started; carrying on")
