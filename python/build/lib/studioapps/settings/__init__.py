"""The shared business settings sections (StudioHub-Functional-Design.md §5).

Every Studio app keeps its own settings screens and storage for the sections it uses: that's
what it runs on standalone. In hub mode StudioHub owns the values, pushes them to the app, and
the app stores them marked "from StudioHub" and shows those fields locked. Taken out of the hub,
the app keeps the last values and they become editable again.

One set of definitions here means the hub and every app agree on the fields:

    from studioapps.settings import SECTIONS, SettingsStore, validate

    store = SettingsStore(conn)              # the app's own database (or each account's)
    store.create()                           # CREATE TABLE IF NOT EXISTS, safe on every start
    profile = store.get("profile")           # a Profile, defaults if never set
    store.put("profile", {...}, source="app")
    store.apply_from_hub({"profile": {...}}, version=7)   # what the hub sent
    store.locked("profile", hub_mode=True)   # True: show it read-only with "Change in StudioHub"
"""

from __future__ import annotations

from .sections import (
    DATE_FORMATS,
    SECRET_FIELDS,
    SECTIONS,
    Address,
    Branding,
    Profile,
    Regional,
    RoleNames,
    Sending,
    SendingProvider,
    SmtpServer,
    Tax,
    Website,
    defaults_for_country,
    model_for,
    public_view,
    validate,
)
from .store import SettingsStore

__all__ = [
    "DATE_FORMATS",
    "SECRET_FIELDS",
    "SECTIONS",
    "Address",
    "Branding",
    "Profile",
    "Regional",
    "RoleNames",
    "Sending",
    "SendingProvider",
    "SettingsStore",
    "SmtpServer",
    "Tax",
    "Website",
    "defaults_for_country",
    "model_for",
    "public_view",
    "validate",
]
