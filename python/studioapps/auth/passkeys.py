"""Passkeys (WebAuthn): registering one, and signing in with it. Needs the `auth` extra
(the `webauthn` package).

Both ceremonies are two calls: `*_options()` gives the browser what to ask the device, with a
challenge the app keeps (in the session or a short-lived row); `verify_*()` checks the browser's
answer against it. The browser side is `navigator.credentials.create()` / `.get()` with the
options as JSON (`PublicKeyCredential.parseCreationOptionsFromJSON` or the polyfill in the UI kit).
"""

from __future__ import annotations

import json
from dataclasses import dataclass
from typing import Any

from webauthn import (
    generate_authentication_options,
    generate_registration_options,
    options_to_json,
    verify_authentication_response,
    verify_registration_response,
)
from webauthn.helpers import base64url_to_bytes, bytes_to_base64url
from webauthn.helpers.exceptions import WebAuthnException
from webauthn.helpers.structs import (
    AuthenticatorSelectionCriteria,
    PublicKeyCredentialDescriptor,
    ResidentKeyRequirement,
    UserVerificationRequirement,
)


class PasskeyError(Exception):
    """The browser's answer didn't check out; the message says why, in words."""


@dataclass(frozen=True)
class Passkey:
    credential_id: str
    """base64url, as the browser gives it."""
    public_key: str
    """base64url COSE key."""
    sign_count: int


@dataclass(frozen=True)
class Options:
    json: str
    """For the browser."""
    challenge: str
    """base64url: keep it until the answer comes back, then pass it to verify."""


def registration_options(
    *, rp_id: str, rp_name: str, user_id: str, user_name: str, display_name: str, existing: list[str]
) -> Options:
    """Ask the device for a new passkey. `existing` (credential ids) stops the same device
    registering twice. Discoverable, so it can sign in without typing an email."""
    options = generate_registration_options(
        rp_id=rp_id,
        rp_name=rp_name,
        user_id=user_id.encode(),
        user_name=user_name,
        user_display_name=display_name or user_name,
        exclude_credentials=[PublicKeyCredentialDescriptor(id=base64url_to_bytes(c)) for c in existing],
        authenticator_selection=AuthenticatorSelectionCriteria(
            resident_key=ResidentKeyRequirement.REQUIRED,
            user_verification=UserVerificationRequirement.PREFERRED,
        ),
    )
    return Options(options_to_json(options), bytes_to_base64url(options.challenge))


def verify_registration(*, answer: dict[str, Any] | str, challenge: str, rp_id: str, origin: str) -> Passkey:
    try:
        verified = verify_registration_response(
            credential=answer if isinstance(answer, str) else json.dumps(answer),
            expected_challenge=base64url_to_bytes(challenge),
            expected_rp_id=rp_id,
            expected_origin=origin,
        )
    except (WebAuthnException, ValueError, KeyError, TypeError) as exc:
        raise PasskeyError(f"The passkey couldn't be added: {exc}") from exc
    return Passkey(
        bytes_to_base64url(verified.credential_id),
        bytes_to_base64url(verified.credential_public_key),
        verified.sign_count,
    )


def authentication_options(*, rp_id: str, allowed: list[str] | None = None) -> Options:
    """Ask the device to sign in. With no `allowed` ids, any of this site's passkeys will do
    (the person picks one; the answer says whose it is)."""
    options = generate_authentication_options(
        rp_id=rp_id,
        allow_credentials=[PublicKeyCredentialDescriptor(id=base64url_to_bytes(c)) for c in allowed or []],
        user_verification=UserVerificationRequirement.PREFERRED,
    )
    return Options(options_to_json(options), bytes_to_base64url(options.challenge))


def credential_of(answer: dict[str, Any] | str) -> str:
    """Which passkey the browser used (its id), to look up before verifying."""
    data = json.loads(answer) if isinstance(answer, str) else answer
    found = data.get("rawId") or data.get("id")
    if not isinstance(found, str) or not found:
        raise PasskeyError("The browser's answer doesn't say which passkey it used")
    return found


def verify_authentication(
    *, answer: dict[str, Any] | str, challenge: str, rp_id: str, origin: str, passkey: Passkey
) -> int:
    """Checks the answer; returns the new sign count to store."""
    try:
        verified = verify_authentication_response(
            credential=answer if isinstance(answer, str) else json.dumps(answer),
            expected_challenge=base64url_to_bytes(challenge),
            expected_rp_id=rp_id,
            expected_origin=origin,
            credential_public_key=base64url_to_bytes(passkey.public_key),
            credential_current_sign_count=passkey.sign_count,
        )
    except (WebAuthnException, ValueError, KeyError, TypeError) as exc:
        raise PasskeyError(f"That passkey didn't work: {exc}") from exc
    return int(verified.new_sign_count)
