"""studioapps.auth: authenticator-app codes, recovery codes and passkey options (StudioHub F9)."""

from __future__ import annotations

import json

import pytest

from studioapps.auth import passkeys, recovery, totp

# RFC 6238 appendix B: the SHA-1 secret "12345678901234567890", 8-digit codes cut to 6.
RFC_SECRET = "GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ"


@pytest.mark.parametrize(
    ("at", "code"),
    [
        (59, "287082"),
        (1111111109, "081804"),
        (1111111111, "050471"),
        (1234567890, "005924"),
        (2000000000, "279037"),
    ],
)
def test_codes_match_the_rfc(at: int, code: str) -> None:
    assert totp.code_at(RFC_SECRET, totp.step_now(at)) == code


def test_a_code_is_accepted_once_and_a_step_either_side() -> None:
    secret = totp.new_secret()
    now = 1_800_000_000.0
    step = totp.step_now(now)
    code = totp.code_at(secret, step)
    assert totp.verify(secret, code, at=now) == step
    assert totp.verify(secret, code, at=now + 30) == step  # a little late
    assert totp.verify(secret, f"{code[:3]} {code[3:]}", at=now) == step  # spaces are fine
    assert totp.verify(secret, code, last_step=step, at=now) is None  # used already
    assert totp.verify(secret, code, at=now + 90) is None  # too late
    assert totp.verify(secret, "12345", at=now) is None


def test_the_address_and_qr_code() -> None:
    secret = totp.new_secret()
    address = totp.address(secret, "ada@example.com", "StudioHub")
    assert address.startswith("otpauth://totp/StudioHub:ada@example.com?")
    assert f"secret={secret}" in address and "issuer=StudioHub" in address
    assert totp.qr_svg(address).startswith("<svg")
    assert totp.grouped("ABCDEFGHIJ") == "ABCD EFGH IJ"


def test_recovery_codes_work_once_each_however_typed() -> None:
    codes = recovery.generate()
    assert len(codes) == 10 and len(set(codes)) == 10
    hashes = [recovery.hash_code(c) for c in codes]
    assert recovery.match(codes[3].upper().replace("-", " "), hashes) == 3
    assert recovery.match("nope-nope", hashes) is None
    assert recovery.match("", hashes) is None


def test_passkey_options_carry_the_challenge_and_exclude_existing() -> None:
    made = passkeys.registration_options(
        rp_id="hub.example.com", rp_name="StudioHub", user_id="usr_1", user_name="ada@example.com",
        display_name="Ada", existing=["AAEC"],
    )  # fmt: skip
    options = json.loads(made.json)
    assert options["challenge"] == made.challenge
    assert options["rp"]["id"] == "hub.example.com"
    assert options["excludeCredentials"][0]["id"] == "AAEC"
    assert options["authenticatorSelection"]["residentKey"] == "required"
    asked = passkeys.authentication_options(rp_id="hub.example.com")
    assert json.loads(asked.json)["challenge"] == asked.challenge


def test_a_bad_answer_is_refused_in_words() -> None:
    with pytest.raises(passkeys.PasskeyError):
        passkeys.verify_registration(answer={"id": "x"}, challenge="AAAA", rp_id="h", origin="https://h")
    with pytest.raises(passkeys.PasskeyError):
        passkeys.credential_of({})
    assert passkeys.credential_of({"id": "abc", "rawId": "abc"}) == "abc"
