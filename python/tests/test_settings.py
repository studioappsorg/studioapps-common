import sqlite3
from decimal import Decimal

import pytest
from pydantic import ValidationError

from studioapps.settings import SECTIONS, SettingsStore, defaults_for_country, public_view, validate


@pytest.fixture
def store() -> SettingsStore:
    s = SettingsStore(sqlite3.connect(":memory:"))
    s.create()
    s.create()  # safe twice
    return s


def test_defaults_when_nothing_is_stored(store: SettingsStore) -> None:
    assert store.get("profile").business_name == ""
    assert store.source("profile") == "app"
    assert store.locked("profile", hub_mode=True) is False
    assert store.hub_version() is None


def test_app_and_hub_values(store: SettingsStore) -> None:
    store.put("profile", {"business_name": "Acme Bakery", "address": {"city": "Perth", "country": "au"}})
    assert store.get("profile").address.country == "AU"
    changed = store.apply_from_hub({"profile": {"business_name": "Acme Bakery Pty Ltd"}, "newer": {}}, 7)
    assert changed == ["profile"]
    assert store.get("profile").business_name == "Acme Bakery Pty Ltd"
    assert store.locked("profile", hub_mode=True) and not store.locked("profile", hub_mode=False)
    assert store.hub_version() == 7
    store.release_from_hub()  # out of the hub: the last values, editable again
    assert store.get("profile").business_name == "Acme Bakery Pty Ltd"
    assert not store.locked("profile", hub_mode=True) and store.hub_version() is None


def test_secrets_stay_unless_replaced_and_are_never_shown(store: SettingsStore) -> None:
    store.put("sending", {"method": "smtp", "from_email": "hello@example.com",
                          "smtp": {"host": "smtp.acme.test", "password": "s3cret"}})  # fmt: skip
    store.put(
        "sending", {"method": "smtp", "from_email": "hi@example.com", "smtp": {"host": "smtp.acme.test"}}
    )
    sending = store.get("sending")
    assert sending.smtp.password == "s3cret" and sending.from_email == "hi@example.com" and sending.ready
    shown = public_view("sending", sending)
    assert shown["smtp"]["password"] == "" and shown["smtp"]["password_set"] is True
    assert shown["provider"]["api_key_set"] is False


@pytest.mark.parametrize(
    ("section", "value"),
    [
        ("regional", {"time_zone": "Mars/Olympus"}),
        ("regional", {"currency": "dollars"}),
        ("regional", {"financial_year_start": "13-01"}),
        ("branding", {"accent": "blue"}),
        ("website", {"origins": ["javascript:alert(1)"]}),
        ("roles", {"names": {"ledger": {"owner": "Boss"}}}),
        ("roles", {"names": {"timekeeper": {"user": "Staff", "admin": "staff"}}}),
        ("tax", {"default_rate": "150"}),
        ("profile", {"email": "not an email"}),
    ],
)
def test_refuses_bad_values(section: str, value: dict[str, object]) -> None:
    with pytest.raises(ValidationError):
        validate(section, value)


def test_good_values() -> None:
    regional = validate(
        "regional", {"time_zone": "Australia/Perth", "currency": "aud", "financial_year_start": "07-01"}
    )
    assert regional.model_dump()["currency"] == "AUD"
    website = validate("website", {"origins": ["https://AcmeBakery.com.au/", " "]})
    assert website.model_dump()["origins"] == ["https://acmebakery.com.au"]
    roles = validate("roles", {"names": {"timekeeper": {"user": " Team member "}}})
    assert roles.name("timekeeper", "user", "User") == "Team member"  # type: ignore[attr-defined]
    assert roles.name("forms", "user", "User") == "User"  # type: ignore[attr-defined]
    assert validate("tax", {"default_rate": "10"}).default_rate == Decimal("10")  # type: ignore[attr-defined]


def test_country_defaults() -> None:
    au = defaults_for_country("au")
    assert au["regional"]["currency"] == "AUD" and au["regional"]["country"] == "AU"
    assert au["tax"]["registration_label"] == "ABN"
    assert validate("regional", au["regional"]) and validate("tax", au["tax"])
    assert defaults_for_country("XX") == {}


def test_every_section_has_a_model() -> None:
    for section in SECTIONS:
        assert validate(section, {}) is not None
