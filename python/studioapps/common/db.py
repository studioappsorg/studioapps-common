"""SQLite access, transactions and schema migrations.

Repositories never open transactions themselves. Each API write runs inside a
single `transaction()`, so a request either fully applies or not at all.
"""

from __future__ import annotations

import re
import sqlite3
from collections.abc import Iterator
from contextlib import contextmanager
from datetime import UTC, datetime
from importlib import resources
from pathlib import Path

_MIGRATION_NAME = re.compile(r"^(\d{3})_[a-z0-9_]+\.sql$")


def now() -> str:
    """Current UTC time as an ISO-8601 string with millisecond precision."""
    return datetime.now(UTC).isoformat(timespec="milliseconds").replace("+00:00", "Z")


def connect(path: Path) -> sqlite3.Connection:
    # Autocommit mode: transactions are explicit via transaction(). The connection
    # may be used from a different worker thread than the one that opened it, but
    # only by one request at a time.
    conn = sqlite3.connect(path, isolation_level=None, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode = WAL")
    conn.execute("PRAGMA synchronous = NORMAL")
    conn.execute("PRAGMA foreign_keys = ON")
    conn.execute("PRAGMA busy_timeout = 5000")
    return conn


@contextmanager
def transaction(conn: sqlite3.Connection) -> Iterator[sqlite3.Connection]:
    """A write transaction. BEGIN IMMEDIATE takes the write lock up front, so
    concurrent writers wait (busy_timeout) instead of failing mid-transaction."""
    conn.execute("BEGIN IMMEDIATE")
    try:
        yield conn
    except BaseException:
        conn.execute("ROLLBACK")
        raise
    conn.execute("COMMIT")


# ---------------------------------------------------------------------------
# Migrations: numbered .sql files (001_start.sql, 002_more.sql, …) in a package.


def migrations(package: str) -> list[tuple[int, str, str]]:
    """A package's migrations, in order: their number, file name and SQL."""
    found = []
    for entry in resources.files(package).iterdir():
        match = _MIGRATION_NAME.match(entry.name)
        if match:
            found.append((int(match.group(1)), entry.name, entry.read_text(encoding="utf-8")))
    found.sort()
    versions = [v for v, _, _ in found]
    if len(set(versions)) != len(versions):
        raise RuntimeError("Two migration files share a version number")
    return found


def _is_blank(sql: str) -> bool:
    return all(not line.strip() or line.strip().startswith("--") for line in sql.splitlines())


def statements(script: str) -> Iterator[str]:
    """Split a SQL script into statements (sqlite3.complete_statement handles
    semicolons inside strings, comments and trigger bodies)."""
    buffer = ""
    for line in script.splitlines(keepends=True):
        buffer += line
        if sqlite3.complete_statement(buffer):
            if not _is_blank(buffer):
                yield buffer.strip()
            buffer = ""
    if not _is_blank(buffer):
        raise ValueError("Migration ends with an incomplete statement")


def _backup(conn: sqlite3.Connection, folder: Path, label: str) -> Path:
    folder.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now(UTC).strftime("%Y%m%dT%H%M%SZ")
    target = folder / f"before-{label}-{stamp}.db"
    dest = sqlite3.connect(target)
    try:
        conn.backup(dest)
    finally:
        dest.close()
    return target


def migrate_database(path: Path, package: str, backups: Path, label: str) -> list[str]:
    """Apply a database's pending migrations in order, in one transaction. Returns their file
    names. An existing database is copied to `backups` (before-<label>-migration-…) first."""
    path.parent.mkdir(parents=True, exist_ok=True)
    conn = connect(path)
    try:
        conn.execute(
            "CREATE TABLE IF NOT EXISTS schema_migrations ("
            " version INTEGER PRIMARY KEY, name TEXT NOT NULL, applied_at TEXT NOT NULL)"
        )
        applied = {row[0] for row in conn.execute("SELECT version FROM schema_migrations")}
        pending = [m for m in migrations(package) if m[0] not in applied]
        if not pending:
            return []
        if applied:
            _backup(conn, backups, f"{label}-migration-{pending[0][0]:03d}")

        # Foreign keys are off while the scripts run, so a migration can rebuild a table
        # (SQLite's recommended way to change a column) without cascading deletes; they're
        # checked before anything is committed.
        # A fault that was there already is left for another day: refusing then would stop the
        # app from starting.
        broken = set(map(tuple, conn.execute("PRAGMA foreign_key_check")))
        conn.execute("PRAGMA foreign_keys = OFF")
        with transaction(conn):
            # Re-check under the write lock in case another process migrated meanwhile.
            applied = {row[0] for row in conn.execute("SELECT version FROM schema_migrations")}
            done = []
            for version, name, script in pending:
                if version in applied:
                    continue
                for statement in statements(script):
                    conn.execute(statement)
                conn.execute(
                    "INSERT INTO schema_migrations (version, name, applied_at) VALUES (?, ?, ?)",
                    (version, name, now()),
                )
                done.append(name)
            if set(map(tuple, conn.execute("PRAGMA foreign_key_check"))) - broken:
                raise RuntimeError(f"Migrating {path.name} would break its links between tables")
        return done
    finally:
        conn.close()
