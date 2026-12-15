"""Two-step sign-in and passkeys, for StudioHub and for apps' own logins (StudioHub F9).

- `totp`: authenticator apps (RFC 6238): a secret, the `otpauth://` address and its QR code, and
  checking a 6-digit code without letting the same code be used twice.
- `recovery`: 10 one-use recovery codes, shown once and kept only hashed.
- `passkeys`: WebAuthn registration and sign-in, through the `webauthn` package.

Storage is the app's: these functions take and return plain values, so each app keeps factors in
its own tables. QR codes and passkeys need the `auth` extra (`studioapps-common[auth]`).
"""

from . import recovery, totp

__all__ = ["recovery", "totp"]
