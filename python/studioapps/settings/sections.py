"""The sections and their fields (design §5.1). Plain pydantic models: apps validate with them,
the hub stores them, and both show the same labels."""

from __future__ import annotations

import re
import zoneinfo
from decimal import Decimal
from typing import Annotated, Any, Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator

SECTIONS: tuple[str, ...] = ("profile", "branding", "regional", "tax", "sending", "website", "roles")

_HEX = re.compile(r"^#[0-9a-fA-F]{6}$")
_ORIGIN = re.compile(r"^https?://[a-z0-9.-]+(:\d{1,5})?$")


class _Section(BaseModel):
    """Unknown keys are ignored, so a section written by a newer hub still loads in an older app."""

    model_config = ConfigDict(extra="ignore", str_strip_whitespace=True)


class Address(_Section):
    line1: Annotated[str, Field(max_length=200)] = ""
    line2: Annotated[str, Field(max_length=200)] = ""
    city: Annotated[str, Field(max_length=100)] = ""
    region: Annotated[str, Field(max_length=100)] = ""
    postcode: Annotated[str, Field(max_length=20)] = ""
    country: Annotated[str, Field(max_length=2)] = ""

    @field_validator("country")
    @classmethod
    def _country(cls, value: str) -> str:
        if value and not re.fullmatch(r"[A-Za-z]{2}", value):
            raise ValueError("use the two-letter country code, such as AU or NZ")
        return value.upper()

    def lines(self) -> list[str]:
        """The address as it's printed: one line per part, empty parts left out."""
        place = " ".join(p for p in (self.city, self.region, self.postcode) if p)
        return [p for p in (self.line1, self.line2, place) if p]


class Profile(_Section):
    """Who the business is: shown on invoices, email footers, booking pages."""

    business_name: Annotated[str, Field(max_length=200)] = ""
    trading_name: Annotated[str, Field(max_length=200)] = ""
    email: EmailStr | None = None
    phone: Annotated[str, Field(max_length=40)] = ""
    website: Annotated[str, Field(max_length=300)] = ""
    address: Address = Field(default_factory=Address)

    @field_validator("email", mode="before")
    @classmethod
    def _blank_email(cls, value: Any) -> Any:
        return None if value == "" else value


class Branding(_Section):
    """How the business looks. Logos are addresses (the hub serves the files)."""

    logo_light: Annotated[str, Field(max_length=500)] = ""
    logo_dark: Annotated[str, Field(max_length=500)] = ""
    icon: Annotated[str, Field(max_length=500)] = ""
    accent: Annotated[str, Field(max_length=7)] = ""
    email_footer: Annotated[str, Field(max_length=1000)] = ""

    @field_validator("accent")
    @classmethod
    def _accent(cls, value: str) -> str:
        if value and not _HEX.match(value):
            raise ValueError("use a colour like #2f7a68")
        return value.lower()


DATE_FORMATS: dict[str, str] = {"dmy": "31/12/2026", "mdy": "12/31/2026", "ymd": "2026-12-31"}


class Regional(_Section):
    country: Annotated[str, Field(max_length=2)] = ""
    time_zone: Annotated[str, Field(max_length=64)] = ""
    currency: Annotated[str, Field(max_length=3)] = ""
    date_format: Literal["", "dmy", "mdy", "ymd"] = ""
    week_starts: Literal["", "monday", "sunday", "saturday"] = ""
    financial_year_start: Annotated[str, Field(max_length=5)] = ""
    """MM-DD, such as 07-01 for Australia."""

    @field_validator("country")
    @classmethod
    def _country(cls, value: str) -> str:
        if value and not re.fullmatch(r"[A-Za-z]{2}", value):
            raise ValueError("use the two-letter country code, such as AU or NZ")
        return value.upper()

    @field_validator("time_zone")
    @classmethod
    def _zone(cls, value: str) -> str:
        if value and value not in zoneinfo.available_timezones():
            raise ValueError("choose a time zone from the list, such as Australia/Perth")
        return value

    @field_validator("currency")
    @classmethod
    def _currency(cls, value: str) -> str:
        if value and not re.fullmatch(r"[A-Za-z]{3}", value):
            raise ValueError("use the three-letter currency code, such as AUD")
        return value.upper()

    @field_validator("financial_year_start")
    @classmethod
    def _year_start(cls, value: str) -> str:
        if value and not re.fullmatch(r"(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])", value):
            raise ValueError("use month and day, such as 07-01")
        return value


class Tax(_Section):
    tax_name: Annotated[str, Field(max_length=30)] = ""
    """GST, VAT, sales tax."""
    registration_label: Annotated[str, Field(max_length=30)] = ""
    """ABN, NZBN, EIN, VAT number."""
    registration_number: Annotated[str, Field(max_length=40)] = ""
    registered: bool = False
    default_rate: Annotated[Decimal, Field(ge=0, le=100, decimal_places=3)] = Decimal("0")


class SmtpServer(_Section):
    host: Annotated[str, Field(max_length=253)] = ""
    port: Annotated[int, Field(ge=1, le=65535)] = 587
    security: Literal["starttls", "tls", "none"] = "starttls"
    username: Annotated[str, Field(max_length=200)] = ""
    password: Annotated[str, Field(max_length=500)] = ""


class SendingProvider(_Section):
    name: Literal["", "postmark", "mailgun", "smtp2go", "authsmtp", "ses"] = ""
    api_key: Annotated[str, Field(max_length=500)] = ""
    domain: Annotated[str, Field(max_length=253)] = ""
    region: Annotated[str, Field(max_length=30)] = ""


class Sending(_Section):
    """How email leaves (design §5.3). `method` empty: not set up yet."""

    method: Literal["", "smtp", "relay", "provider"] = ""
    from_name: Annotated[str, Field(max_length=200)] = ""
    from_email: EmailStr | None = None
    reply_to: EmailStr | None = None
    smtp: SmtpServer = Field(default_factory=SmtpServer)
    provider: SendingProvider = Field(default_factory=SendingProvider)
    relay_username: Annotated[str, Field(max_length=200)] = ""
    relay_password: Annotated[str, Field(max_length=500)] = ""

    @field_validator("from_email", "reply_to", mode="before")
    @classmethod
    def _blank(cls, value: Any) -> Any:
        return None if value == "" else value

    @property
    def ready(self) -> bool:
        if not self.from_email:
            return False
        if self.method == "smtp":
            return bool(self.smtp.host)
        if self.method == "provider":
            return bool(self.provider.name and self.provider.api_key)
        if self.method == "relay":
            return bool(self.relay_username and self.relay_password)
        return False


class Website(_Section):
    """The business's own website, which calls the apps' public endpoints (forms, bookings)."""

    address: Annotated[str, Field(max_length=300)] = ""
    origins: Annotated[list[str], Field(max_length=20)] = Field(default_factory=list)

    @field_validator("origins")
    @classmethod
    def _origins(cls, value: list[str]) -> list[str]:
        cleaned = [v.strip().rstrip("/").lower() for v in value if v.strip()]
        for origin in cleaned:
            if not _ORIGIN.match(origin):
                raise ValueError(f"{origin} isn't a web address like https://example.com")
        return cleaned


class RoleNames(_Section):
    """The account's own names for app roles (design §3.7): {app slug: {role id: name}}.
    IDs never change; only what people see. The owner role keeps its name."""

    names: dict[str, dict[str, str]] = Field(default_factory=dict)

    @field_validator("names")
    @classmethod
    def _names(cls, value: dict[str, dict[str, str]]) -> dict[str, dict[str, str]]:
        for app, roles in value.items():
            if "owner" in roles:
                raise ValueError("the Owner role keeps its name")
            shown = [n.strip() for n in roles.values()]
            if any(not n or len(n) > 30 for n in shown):
                raise ValueError("role names are 1 to 30 characters")
            if len({n.lower() for n in shown}) != len(shown):
                raise ValueError(f"{app}: two roles can't have the same name")
        return {app: {r: n.strip() for r, n in roles.items()} for app, roles in value.items()}

    def name(self, app: str, role: str, default: str) -> str:
        return self.names.get(app, {}).get(role, default)


_MODELS: dict[str, type[_Section]] = {
    "profile": Profile,
    "branding": Branding,
    "regional": Regional,
    "tax": Tax,
    "sending": Sending,
    "website": Website,
    "roles": RoleNames,
}

SECRET_FIELDS: dict[str, tuple[str, ...]] = {
    "sending": ("smtp.password", "provider.api_key", "relay_password"),
}
"""Fields never shown back once saved: screens show "saved" and leave them blank."""


def model_for(section: str) -> type[_Section]:
    if section not in _MODELS:
        raise KeyError(f"No settings section called {section!r}")
    return _MODELS[section]


def validate(section: str, value: dict[str, Any]) -> _Section:
    """The section's model for `value`. Raises pydantic.ValidationError with field-level messages."""
    return model_for(section).model_validate(value)


def public_view(section: str, value: _Section) -> dict[str, Any]:
    """The section as a screen may show it: secrets replaced by whether they're set."""
    data = value.model_dump(mode="json")
    for path in SECRET_FIELDS.get(section, ()):
        *parents, leaf = path.split(".")
        node = data
        for part in parents:
            node = node[part]
        node[f"{leaf}_set"] = bool(node.get(leaf))
        node[leaf] = ""
    return data


# Sensible starting values by country, so a non-technical owner only confirms (design §3.6).
_COUNTRIES: dict[str, dict[str, dict[str, Any]]] = {
    "AU": {
        "regional": {
            "currency": "AUD",
            "date_format": "dmy",
            "week_starts": "monday",
            "financial_year_start": "07-01",
        },
        "tax": {"tax_name": "GST", "registration_label": "ABN", "default_rate": "10"},
    },
    "NZ": {
        "regional": {
            "currency": "NZD",
            "date_format": "dmy",
            "week_starts": "monday",
            "financial_year_start": "04-01",
        },
        "tax": {"tax_name": "GST", "registration_label": "GST number", "default_rate": "15"},
    },
    "US": {
        "regional": {
            "currency": "USD",
            "date_format": "mdy",
            "week_starts": "sunday",
            "financial_year_start": "01-01",
        },
        "tax": {"tax_name": "Sales tax", "registration_label": "EIN", "default_rate": "0"},
    },
    "GB": {
        "regional": {
            "currency": "GBP",
            "date_format": "dmy",
            "week_starts": "monday",
            "financial_year_start": "04-06",
        },
        "tax": {"tax_name": "VAT", "registration_label": "VAT number", "default_rate": "20"},
    },
    "CA": {
        "regional": {
            "currency": "CAD",
            "date_format": "ymd",
            "week_starts": "sunday",
            "financial_year_start": "01-01",
        },
        "tax": {"tax_name": "GST/HST", "registration_label": "Business number", "default_rate": "5"},
    },
}


def defaults_for_country(country: str) -> dict[str, dict[str, Any]]:
    """Starting values for the regional and tax sections. Empty for countries not listed yet."""
    found = _COUNTRIES.get(country.upper(), {})
    return {section: {**values, **({"country": country.upper()} if section == "regional" else {})}
            for section, values in found.items()}  # fmt: skip
