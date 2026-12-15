"""Customer accounts and sign-in, kept apart from staff (StudioHub F10, design §12.2).

The business's customers (members, people who book, group members, buyers of gated pages) are
not its staff: there may be thousands, and they never get staff sessions. One library gives them
one sign-in across Members, Groups, Bookings and Pages:

- **Standalone,** each app that needs it runs this with its own customers, in its own database
  (`realm` ""). Its customers belong to that app.
- **In hub mode,** the hub runs it for each account (`realm` = the account's id) at
  `/_hub/customer/sign-in`, with its own cookie, and the gateway tells apps who the customer is
  (`X-Studio-Customer`, `-Email`, `-Name`). Apps then switch their own customer sign-in off.

Signing in: a magic link by email (which also makes the account the first time), a password, or a
passkey (`studioapps.auth.passkeys`, with the `auth` extra). Sessions are cookies holding a random
token; only hashes of tokens are stored. Recovery is a magic link.

`export_customers()` / `import_customers()` move customers into a hub with their password hashes,
merging by email; `import_customers(..., dry_run=True)` is the summary the owner sees first.

Storage: `SCHEMA` makes the tables; call `ensure_schema(conn)` at start-up (or copy `SCHEMA` into
a migration). Every function takes the caller's connection and works inside their transaction.
"""

from __future__ import annotations

import base64
import hashlib
import hmac
import secrets
import sqlite3
from dataclasses import dataclass
from datetime import UTC, datetime, timedelta
from typing import Any

SCHEMA = """
CREATE TABLE IF NOT EXISTS customers (
    id              TEXT PRIMARY KEY,
    realm           TEXT NOT NULL DEFAULT '',        -- '' standalone; the account's id in a hub
    email           TEXT NOT NULL,
    name            TEXT NOT NULL DEFAULT '',
    password_hash   TEXT NOT NULL DEFAULT '',
    status          TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'blocked')),
    contact_id      TEXT NOT NULL DEFAULT '',        -- Contact's id for them, once known
    created_at      TEXT NOT NULL,
    last_sign_in_at TEXT,
    UNIQUE (realm, email)
);
CREATE TABLE IF NOT EXISTS customer_sessions (
    token_hash   TEXT PRIMARY KEY,
    customer_id  TEXT NOT NULL REFERENCES customers (id) ON DELETE CASCADE,
    csrf_token   TEXT NOT NULL,
    user_agent   TEXT NOT NULL DEFAULT '',
    created_at   TEXT NOT NULL,
    expires_at   TEXT NOT NULL,
    last_seen_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS customer_sessions_by_customer ON customer_sessions (customer_id);
CREATE TABLE IF NOT EXISTS customer_links (
    token_hash TEXT PRIMARY KEY,
    realm      TEXT NOT NULL DEFAULT '',
    email      TEXT NOT NULL,
    name       TEXT NOT NULL DEFAULT '',
    next       TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    used_at    TEXT
);
CREATE TABLE IF NOT EXISTS customer_factors (
    id            TEXT PRIMARY KEY,
    customer_id   TEXT NOT NULL REFERENCES customers (id) ON DELETE CASCADE,
    name          TEXT NOT NULL DEFAULT '',
    credential_id TEXT NOT NULL UNIQUE,
    public_key    TEXT NOT NULL,
    sign_count    INTEGER NOT NULL DEFAULT 0,
    created_at    TEXT NOT NULL,
    last_used_at  TEXT
);
"""

SESSION_LIFETIME = timedelta(days=30)
LINK_LIFETIME = timedelta(minutes=30)
COOKIE = "studio_customer"
"""The customer's cookie. Staff sessions use another, so the two never cross."""

_N, _R, _P = 2**14, 8, 1


class CustomerProblem(Exception):
    """Something that can't be done; the message says why, in words a customer understands."""


@dataclass(frozen=True)
class Customer:
    id: str
    realm: str
    email: str
    name: str
    contact_id: str
    has_password: bool


@dataclass(frozen=True)
class CustomerSession:
    customer: Customer
    csrf_token: str
    expires_at: str


def ensure_schema(conn: sqlite3.Connection) -> None:
    conn.executescript(SCHEMA)


def _now() -> datetime:
    return datetime.now(UTC)


def _iso(moment: datetime) -> str:
    return moment.isoformat(timespec="milliseconds").replace("+00:00", "Z")


def _hash(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()


def _b64(data: bytes) -> str:
    return base64.b64encode(data).decode()


def _id() -> str:
    return "cus_" + secrets.token_hex(13).upper()


def normalise_email(email: str) -> str:
    cleaned = email.strip().lower()
    if "@" not in cleaned or len(cleaned) > 320 or any(ch.isspace() for ch in cleaned):
        raise CustomerProblem("That isn't an email address")
    return cleaned


def hash_password(password: str) -> str:
    salt = secrets.token_bytes(16)
    digest = hashlib.scrypt(password.encode(), salt=salt, n=_N, r=_R, p=_P, maxmem=64 * 1024 * 1024, dklen=32)
    return f"scrypt${_N}${_R}${_P}${_b64(salt)}${_b64(digest)}"


def check_password(password: str, stored: str) -> bool:
    try:
        scheme, n, r, p, salt, expected = stored.split("$")
        if scheme != "scrypt":
            return False
        digest = hashlib.scrypt(
            password.encode(), salt=base64.b64decode(salt), n=int(n), r=int(r), p=int(p),
            maxmem=128 * 1024 * 1024, dklen=32,
        )  # fmt: skip
    except (ValueError, TypeError):
        return False
    return hmac.compare_digest(_b64(digest), expected)


def _customer(row: sqlite3.Row) -> Customer:
    return Customer(
        row["id"], row["realm"], row["email"], row["name"], row["contact_id"], bool(row["password_hash"])
    )


# ------------------------------------------------------------------------------ customers


def find(conn: sqlite3.Connection, realm: str, email: str) -> Customer | None:
    row = conn.execute(
        "SELECT * FROM customers WHERE realm = ? AND email = ?", (realm, normalise_email(email))
    ).fetchone()
    return _customer(row) if row else None


def get(conn: sqlite3.Connection, customer_id: str) -> Customer | None:
    row = conn.execute("SELECT * FROM customers WHERE id = ?", (customer_id,)).fetchone()
    return _customer(row) if row else None


def find_or_create(conn: sqlite3.Connection, realm: str, email: str, name: str = "") -> Customer:
    email = normalise_email(email)
    found = find(conn, realm, email)
    if found:
        if name and not found.name:
            conn.execute("UPDATE customers SET name = ? WHERE id = ?", (name.strip()[:200], found.id))
            return get(conn, found.id) or found
        return found
    customer_id = _id()
    conn.execute(
        "INSERT INTO customers (id, realm, email, name, created_at) VALUES (?, ?, ?, ?, ?)",
        (customer_id, realm, email, name.strip()[:200], _iso(_now())),
    )
    made = get(conn, customer_id)
    assert made is not None
    return made


def set_password(conn: sqlite3.Connection, customer_id: str, password: str) -> None:
    if len(password) < 10:
        raise CustomerProblem("Use at least 10 characters")
    conn.execute(
        "UPDATE customers SET password_hash = ? WHERE id = ?", (hash_password(password), customer_id)
    )


def set_contact(conn: sqlite3.Connection, customer_id: str, contact_id: str) -> None:
    conn.execute("UPDATE customers SET contact_id = ? WHERE id = ?", (contact_id, customer_id))


def authenticate(conn: sqlite3.Connection, realm: str, email: str, password: str) -> Customer | None:
    """The customer, when the password is right and they may sign in."""
    try:
        email = normalise_email(email)
    except CustomerProblem:
        return None
    row = conn.execute("SELECT * FROM customers WHERE realm = ? AND email = ?", (realm, email)).fetchone()
    if row is None or row["status"] != "active" or not row["password_hash"]:
        hash_password(password)  # the same time whether or not they exist
        return None
    return _customer(row) if check_password(password, row["password_hash"]) else None


# ------------------------------------------------------------------------------ magic links


def new_link(conn: sqlite3.Connection, realm: str, email: str, *, name: str = "", next_path: str = "") -> str:
    """A one-use sign-in link's token, for the caller to email. Also how new customers join, and
    how someone who forgot their password gets back in."""
    token = secrets.token_urlsafe(32)
    at = _now()
    conn.execute("DELETE FROM customer_links WHERE expires_at < ?", (_iso(at),))
    conn.execute(
        "INSERT INTO customer_links (token_hash, realm, email, name, next, created_at, expires_at)"
        " VALUES (?, ?, ?, ?, ?, ?, ?)",
        (_hash(token), realm, normalise_email(email), name.strip()[:200], safe_next(next_path), _iso(at),
         _iso(at + LINK_LIFETIME)),
    )  # fmt: skip
    return token


def use_link(conn: sqlite3.Connection, realm: str, token: str) -> tuple[Customer, str]:
    """The customer the link is for (made now if they're new) and where to go next."""
    row = conn.execute(
        "SELECT * FROM customer_links WHERE token_hash = ? AND realm = ?", (_hash(token), realm)
    ).fetchone()
    if row is None or row["used_at"] or row["expires_at"] < _iso(_now()):
        raise CustomerProblem("That link has expired or been used. Ask for a new one.")
    conn.execute(
        "UPDATE customer_links SET used_at = ? WHERE token_hash = ?", (_iso(_now()), row["token_hash"])
    )
    customer = find_or_create(conn, realm, row["email"], row["name"])
    if (
        conn.execute("SELECT status FROM customers WHERE id = ?", (customer.id,)).fetchone()["status"]
        != "active"
    ):
        raise CustomerProblem("This account can't sign in")
    return customer, row["next"]


def safe_next(path: str) -> str:
    """Only a path on this site, never another site."""
    if not path.startswith("/") or path.startswith("//") or "\\" in path or len(path) > 500:
        return ""
    return path


# ------------------------------------------------------------------------------ sessions


def start_session(conn: sqlite3.Connection, customer_id: str, user_agent: str = "") -> str:
    """A new session's token, for the cookie."""
    token = secrets.token_urlsafe(32)
    at = _now()
    conn.execute("DELETE FROM customer_sessions WHERE expires_at < ?", (_iso(at),))
    conn.execute(
        "INSERT INTO customer_sessions (token_hash, customer_id, csrf_token, user_agent, created_at,"
        " expires_at, last_seen_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
        (_hash(token), customer_id, secrets.token_urlsafe(24), user_agent[:300], _iso(at),
         _iso(at + SESSION_LIFETIME), _iso(at)),
    )  # fmt: skip
    conn.execute("UPDATE customers SET last_sign_in_at = ? WHERE id = ?", (_iso(at), customer_id))
    return token


def load_session(conn: sqlite3.Connection, token: str, realm: str | None = None) -> CustomerSession | None:
    """The session for this cookie, or None. With `realm`, only a session of that realm."""
    if not token:
        return None
    row = conn.execute(
        "SELECT s.csrf_token, s.expires_at, c.* FROM customer_sessions s"
        " JOIN customers c ON c.id = s.customer_id WHERE s.token_hash = ?",
        (_hash(token),),
    ).fetchone()
    if row is None or row["expires_at"] < _iso(_now()) or row["status"] != "active":
        return None
    if realm is not None and row["realm"] != realm:
        return None
    return CustomerSession(_customer(row), row["csrf_token"], row["expires_at"])


def end_session(conn: sqlite3.Connection, token: str) -> None:
    conn.execute("DELETE FROM customer_sessions WHERE token_hash = ?", (_hash(token),))


def end_all_sessions(conn: sqlite3.Connection, customer_id: str) -> None:
    conn.execute("DELETE FROM customer_sessions WHERE customer_id = ?", (customer_id,))


# ------------------------------------------------------------------------------ passkeys


def passkeys_of(conn: sqlite3.Connection, customer_id: str) -> list[dict[str, Any]]:
    return [
        dict(r)
        for r in conn.execute(
            "SELECT id, name, credential_id, created_at, last_used_at FROM customer_factors"
            " WHERE customer_id = ? ORDER BY created_at",
            (customer_id,),
        )
    ]


def add_passkey(
    conn: sqlite3.Connection,
    customer_id: str,
    credential_id: str,
    public_key: str,
    sign_count: int,
    name: str = "",
) -> None:
    conn.execute(
        "INSERT INTO customer_factors (id, customer_id, name, credential_id, public_key, sign_count,"
        " created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
        ("cpk_" + secrets.token_hex(13).upper(), customer_id, name.strip()[:60] or "Passkey", credential_id,
         public_key, sign_count, _iso(_now())),
    )  # fmt: skip


def passkey_by_credential(conn: sqlite3.Connection, realm: str, credential_id: str) -> sqlite3.Row | None:
    row: sqlite3.Row | None = conn.execute(
        "SELECT f.*, c.realm FROM customer_factors f JOIN customers c ON c.id = f.customer_id"
        " WHERE f.credential_id = ? AND c.realm = ?",
        (credential_id, realm),
    ).fetchone()
    return row


def passkey_used(conn: sqlite3.Connection, factor_id: str, sign_count: int) -> None:
    conn.execute(
        "UPDATE customer_factors SET sign_count = ?, last_used_at = ? WHERE id = ?",
        (sign_count, _iso(_now()), factor_id),
    )


# ------------------------------------------------------------------------------ moving into a hub


EXPORT_FORMAT = "studioapps-customers/1"


def export_customers(conn: sqlite3.Connection, realm: str = "") -> dict[str, Any]:
    """Every customer with their password hash and passkeys, for joining a hub."""
    people = []
    for row in conn.execute("SELECT * FROM customers WHERE realm = ? ORDER BY created_at", (realm,)):
        keys = conn.execute(
            "SELECT name, credential_id, public_key, sign_count FROM customer_factors WHERE customer_id = ?",
            (row["id"],),
        ).fetchall()
        people.append(
            {
                "id": row["id"], "email": row["email"], "name": row["name"],
                "password_hash": row["password_hash"],
                "status": row["status"], "contact_id": row["contact_id"], "created_at": row["created_at"],
                "passkeys": [dict(k) for k in keys],
            }
        )  # fmt: skip
    return {"format": EXPORT_FORMAT, "customers": people}


def import_customers(
    conn: sqlite3.Connection, realm: str, exported: dict[str, Any], *, dry_run: bool = False
) -> dict[str, Any]:
    """Merge another store's customers in, by email. A new email is added with its password; an
    existing one keeps its own password if it has one, and takes the incoming one if it doesn't.
    Returns the summary the owner sees first (`dry_run`) and the old id → new id map."""
    if exported.get("format") != EXPORT_FORMAT:
        raise CustomerProblem("That isn't a customer export")
    added, merged, passwords = 0, 0, 0
    ids: dict[str, str] = {}
    for person in exported.get("customers") or []:
        try:
            email = normalise_email(str(person.get("email", "")))
        except CustomerProblem:
            continue
        found = find(conn, realm, email)
        incoming = str(person.get("password_hash") or "")
        if found is None:
            added += 1
            if dry_run:
                continue
            made = find_or_create(conn, realm, email, str(person.get("name") or ""))
            conn.execute(
                "UPDATE customers SET password_hash = ?, status = ?, contact_id = ? WHERE id = ?",
                (incoming, "blocked" if person.get("status") == "blocked" else "active",
                 str(person.get("contact_id") or ""), made.id),
            )  # fmt: skip
            target = made.id
        else:
            merged += 1
            if not found.has_password and incoming:
                passwords += 1
                if not dry_run:
                    conn.execute("UPDATE customers SET password_hash = ? WHERE id = ?", (incoming, found.id))
            target = found.id
        if dry_run:
            continue
        ids[str(person.get("id") or email)] = target
        for key in person.get("passkeys") or []:
            if not conn.execute(
                "SELECT 1 FROM customer_factors WHERE credential_id = ?", (key["credential_id"],)
            ).fetchone():
                count = int(key.get("sign_count", 0))
                add_passkey(
                    conn, target, key["credential_id"], key["public_key"], count, str(key.get("name") or "")
                )
    return {"added": added, "merged": merged, "passwords_taken": passwords, "ids": ids}
