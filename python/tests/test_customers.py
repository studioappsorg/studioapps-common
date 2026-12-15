"""studioapps.customers: one customer sign-in, standalone or in a hub (StudioHub F10)."""

from __future__ import annotations

import sqlite3

import pytest

from studioapps import customers
from studioapps.customers import pages


@pytest.fixture
def conn() -> sqlite3.Connection:
    db = sqlite3.connect(":memory:")
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys = ON")
    customers.ensure_schema(db)
    return db


def test_a_link_makes_the_account_and_signs_in(conn: sqlite3.Connection) -> None:
    token = customers.new_link(conn, "", "Sam@Example.com", name="Sam", next_path="/groups/yoga")
    who, next_path = customers.use_link(conn, "", token)
    assert who.email == "sam@example.com" and who.name == "Sam" and next_path == "/groups/yoga"
    with pytest.raises(customers.CustomerProblem):
        customers.use_link(conn, "", token)  # once only
    session = customers.start_session(conn, who.id)
    loaded = customers.load_session(conn, session)
    assert loaded is not None and loaded.customer.id == who.id and loaded.csrf_token
    customers.end_session(conn, session)
    assert customers.load_session(conn, session) is None


def test_passwords(conn: sqlite3.Connection) -> None:
    sam = customers.find_or_create(conn, "", "sam@example.com")
    assert customers.authenticate(conn, "", "sam@example.com", "anything at all") is None  # no password yet
    with pytest.raises(customers.CustomerProblem):
        customers.set_password(conn, sam.id, "short")
    customers.set_password(conn, sam.id, "a long enough password")
    assert customers.authenticate(conn, "", "SAM@example.com", "a long enough password") is not None
    assert customers.authenticate(conn, "", "sam@example.com", "wrong password!") is None


def test_realms_keep_accounts_apart(conn: sqlite3.Connection) -> None:
    a = customers.find_or_create(conn, "acc_A", "sam@example.com")
    b = customers.find_or_create(conn, "acc_B", "sam@example.com")
    assert a.id != b.id
    token = customers.start_session(conn, a.id)
    assert customers.load_session(conn, token, realm="acc_A") is not None
    assert customers.load_session(conn, token, realm="acc_B") is None
    link = customers.new_link(conn, "acc_A", "jo@example.com")
    with pytest.raises(customers.CustomerProblem):
        customers.use_link(conn, "acc_B", link)


def test_only_paths_here_are_followed() -> None:
    assert customers.safe_next("/members/my/") == "/members/my/"
    assert customers.safe_next("https://evil.example/") == ""
    assert customers.safe_next("//evil.example/") == ""


def test_moving_customers_into_a_hub_keeps_passwords(conn: sqlite3.Connection) -> None:
    app = sqlite3.connect(":memory:")
    app.row_factory = sqlite3.Row
    customers.ensure_schema(app)
    sam = customers.find_or_create(app, "", "sam@example.com", "Sam")
    customers.set_password(app, sam.id, "sam's old password")
    customers.add_passkey(app, sam.id, "cred-1", "key", 3, "Phone")
    jo = customers.find_or_create(app, "", "jo@example.com")
    customers.set_password(app, jo.id, "jo's app password")
    exported = customers.export_customers(app)

    already = customers.find_or_create(conn, "acc_A", "jo@example.com")  # Jo booked in another app
    summary = customers.import_customers(conn, "acc_A", exported, dry_run=True)
    assert (summary["added"], summary["merged"], summary["passwords_taken"]) == (1, 1, 1)
    assert customers.find(conn, "acc_A", "sam@example.com") is None  # a dry run changes nothing

    done = customers.import_customers(conn, "acc_A", exported)
    assert done["ids"][sam.id] != sam.id or done["ids"][sam.id]
    assert customers.authenticate(conn, "acc_A", "sam@example.com", "sam's old password") is not None
    assert customers.authenticate(conn, "acc_A", "jo@example.com", "jo's app password") is not None
    assert customers.find(conn, "acc_A", "jo@example.com").id == already.id  # type: ignore[union-attr]
    assert customers.passkey_by_credential(conn, "acc_A", "cred-1") is not None


def test_pages_escape_and_brand() -> None:
    page = pages.sign_in(pages.Brand("Swan <River> Yoga", "#2a6"), action="/sign-in", email='"x', error="<b>")
    assert "Swan &lt;River&gt; Yoga" in page and "&lt;b&gt;" in page and "&quot;x" in page
    assert "Check your email" in pages.sign_in(pages.Brand("Y"), action="/s", email="a@b.c", sent=True)
