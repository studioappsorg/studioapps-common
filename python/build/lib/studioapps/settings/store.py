"""Where an app keeps the shared sections: one table in its own SQLite database (or in each
account's, for apps with several accounts). Works the same with or without StudioHub."""

from __future__ import annotations

import json
import sqlite3
from datetime import UTC, datetime
from typing import Any, Literal

from .sections import SECTIONS, _Section, model_for, validate

Source = Literal["app", "hub"]

TABLE_SQL = """
CREATE TABLE IF NOT EXISTS shared_settings (
    section    TEXT PRIMARY KEY,
    value      TEXT NOT NULL,             -- the section as JSON
    source     TEXT NOT NULL DEFAULT 'app' CHECK (source IN ('app', 'hub')),
    updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS shared_settings_state (
    key   TEXT PRIMARY KEY,               -- hub_version: the last version the hub sent
    value TEXT NOT NULL
);
"""


def _now() -> str:
    return datetime.now(UTC).isoformat(timespec="milliseconds").replace("+00:00", "Z")


class SettingsStore:
    def __init__(self, conn: sqlite3.Connection) -> None:
        self.conn = conn

    def create(self) -> None:
        """Make the tables if they aren't there. Safe to call on every start."""
        self.conn.executescript(TABLE_SQL)

    # ---- reading

    def get(self, section: str) -> Any:
        """The section's model: what's stored, or the defaults if nothing is."""
        row = self.conn.execute("SELECT value FROM shared_settings WHERE section = ?", (section,)).fetchone()
        model = model_for(section)
        return model.model_validate(json.loads(row[0])) if row else model()

    def source(self, section: str) -> Source:
        row = self.conn.execute("SELECT source FROM shared_settings WHERE section = ?", (section,)).fetchone()
        return "hub" if row and row[0] == "hub" else "app"

    def locked(self, section: str, *, hub_mode: bool) -> bool:
        """Show it read-only with "Change in StudioHub": only in hub mode, and only once the
        hub has sent it. Standalone, nothing is ever locked by the hub."""
        return hub_mode and self.source(section) == "hub"

    def hub_version(self) -> int | None:
        row = self.conn.execute(
            "SELECT value FROM shared_settings_state WHERE key = 'hub_version'"
        ).fetchone()
        return int(row[0]) if row else None

    def all(self) -> dict[str, dict[str, Any]]:
        """Every section that's been set, as JSON-ready dicts (for offering to the hub)."""
        rows = self.conn.execute("SELECT section, value FROM shared_settings").fetchall()
        return {r[0]: json.loads(r[1]) for r in rows if r[0] in SECTIONS}

    # ---- writing

    def put(self, section: str, value: dict[str, Any] | _Section, *, source: Source = "app") -> Any:
        """Save a section. `value` is validated; secrets left blank keep what's stored."""
        model = (
            value if isinstance(value, _Section) else validate(section, self._keep_secrets(section, value))
        )
        self.conn.execute(
            "INSERT INTO shared_settings (section, value, source, updated_at) VALUES (?, ?, ?, ?)"
            " ON CONFLICT (section) DO UPDATE SET value = excluded.value, source = excluded.source,"
            " updated_at = excluded.updated_at",
            (section, model.model_dump_json(), source, _now()),
        )
        return model

    def apply_from_hub(self, sections: dict[str, dict[str, Any]], version: int) -> list[str]:
        """Store what the hub sent, marked "from StudioHub". Sections this app doesn't know are
        skipped. Returns the sections changed."""
        changed = []
        for section, value in sections.items():
            if section not in SECTIONS:
                continue
            self.put(section, validate(section, value), source="hub")
            changed.append(section)
        self.conn.execute(
            "INSERT INTO shared_settings_state (key, value) VALUES ('hub_version', ?)"
            " ON CONFLICT (key) DO UPDATE SET value = excluded.value",
            (str(version),),
        )
        return changed

    def release_from_hub(self) -> None:
        """Out of the hub: everything becomes the app's own again, with the last values."""
        self.conn.execute("UPDATE shared_settings SET source = 'app'")
        self.conn.execute("DELETE FROM shared_settings_state WHERE key = 'hub_version'")

    def _keep_secrets(self, section: str, value: dict[str, Any]) -> dict[str, Any]:
        from .sections import SECRET_FIELDS

        stored = self.get(section).model_dump()
        merged: dict[str, Any] = json.loads(json.dumps(value))
        for path in SECRET_FIELDS.get(section, ()):
            *parents, leaf = path.split(".")
            node, old = merged, stored
            for part in parents:
                node = node.setdefault(part, {})
                old = old.get(part, {})
            if not node.get(leaf):
                node[leaf] = old.get(leaf, "")
        return merged
