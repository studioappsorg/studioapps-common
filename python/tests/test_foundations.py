"""Ids, problems, and the database."""

from __future__ import annotations

import importlib
import logging
import sys
from pathlib import Path

import pytest
from fastapi import FastAPI
from fastapi.responses import HTMLResponse
from fastapi.testclient import TestClient

from studioapps.common import db, ids
from studioapps.common.problems import ProblemError, Problems, not_found


def test_ids() -> None:
    made = [ids.new_id("per") for _ in range(2000)]
    assert made == sorted(made) and len(set(made)) == 2000
    assert ids.has_prefix(made[0], "per")
    assert not ids.has_prefix(made[0], "pe") and not ids.has_prefix(made[0] + "x", "per")


@pytest.fixture
def package(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> Path:
    folder = tmp_path / "some_migrations"
    folder.mkdir()
    (folder / "__init__.py").touch()
    (folder / "notes.sql").write_text("not one")
    (folder / "001_start.sql").write_text(
        "-- Start; here\nCREATE TABLE a (id INTEGER PRIMARY KEY, name TEXT);\n"
        "CREATE TABLE b (a_id INTEGER NOT NULL REFERENCES a (id) ON DELETE CASCADE);\n"
        "INSERT INTO a VALUES (1, 'x;y');\nINSERT INTO b VALUES (1);\n"
    )
    monkeypatch.syspath_prepend(str(tmp_path))
    monkeypatch.delitem(sys.modules, "some_migrations", raising=False)  # another test's
    importlib.invalidate_caches()
    return folder


def run(tmp_path: Path) -> list[str]:
    return db.migrate_database(tmp_path / "d" / "x.db", "some_migrations", tmp_path / "backups", "main")


def rows(tmp_path: Path, query: str) -> list[tuple[object, ...]]:
    conn = db.connect(tmp_path / "d" / "x.db")
    found = [tuple(r) for r in conn.execute(query)]
    conn.close()
    return found


def test_migrations(tmp_path: Path, package: Path) -> None:
    assert run(tmp_path) == ["001_start.sql"] and run(tmp_path) == []
    assert not (tmp_path / "backups").exists()  # there was nothing to copy
    # Changing a column means making the table again, which mustn't take b's rows with it.
    (package / "002_rebuild.sql").write_text(
        "CREATE TABLE a2 (id INTEGER PRIMARY KEY, name TEXT NOT NULL);\nINSERT INTO a2 SELECT * FROM a;\n"
        "DROP TABLE a;\nALTER TABLE a2 RENAME TO a;\n"
    )
    assert run(tmp_path) == ["002_rebuild.sql"]
    assert rows(tmp_path, "SELECT * FROM b") == [(1,)] and rows(tmp_path, "SELECT name FROM a") == [("x;y",)]
    assert [p.name.startswith("before-main-migration-002-") for p in (tmp_path / "backups").iterdir()] == [
        True
    ]


def test_a_migration_that_fails_changes_nothing(tmp_path: Path, package: Path) -> None:
    run(tmp_path)
    (package / "002_more.sql").write_text("CREATE TABLE c (id);\nINSERT INTO nowhere VALUES (1);\n")
    with pytest.raises(Exception, match="nowhere"):
        run(tmp_path)
    (package / "002_more.sql").write_text("DELETE FROM a;\n")  # leaves b's row pointing at nothing
    with pytest.raises(RuntimeError, match="links between tables"):
        run(tmp_path)
    assert rows(tmp_path, "SELECT name FROM sqlite_master WHERE name = 'c'") == []
    assert rows(tmp_path, "SELECT id FROM a") == [(1,)]
    assert rows(tmp_path, "SELECT version FROM schema_migrations") == [(1,)]


def test_a_fault_that_was_there_already_doesnt_stop_a_migration(tmp_path: Path, package: Path) -> None:
    run(tmp_path)
    conn = db.connect(tmp_path / "d" / "x.db")
    conn.execute("PRAGMA foreign_keys = OFF")
    conn.execute("INSERT INTO b VALUES (99)")
    conn.close()
    (package / "002_more.sql").write_text("CREATE TABLE c (id);\n")
    assert run(tmp_path) == ["002_more.sql"]


def test_two_migrations_with_one_number(tmp_path: Path, package: Path) -> None:
    (package / "001_again.sql").write_text("SELECT 1;\n")
    with pytest.raises(RuntimeError, match="share"):
        run(tmp_path)


def test_a_transaction_is_all_or_nothing(tmp_path: Path) -> None:
    conn = db.connect(tmp_path / "x.db")
    conn.execute("CREATE TABLE t (a)")
    with pytest.raises(ValueError), db.transaction(conn):
        conn.execute("INSERT INTO t VALUES (1)")
        raise ValueError
    with db.transaction(conn):
        conn.execute("INSERT INTO t VALUES (2)")
    assert [r["a"] for r in conn.execute("SELECT a FROM t")] == [2]
    conn.close()


def test_problems() -> None:
    app = FastAPI()
    Problems("https://x/", logging.getLogger("test")).install(
        app, lambda request, exc: HTMLResponse("page", exc.status) if "page" in request.url.path else None
    )

    @app.get("/raise/{what}")
    def fail(what: str, number: int = 0) -> None:
        if what == "bug":
            raise KeyError("secret")
        if what == "busy":
            raise ProblemError(409, "busy", "Busy", "Wait.", again=5)
        raise not_found("Person", what)

    client = TestClient(app, raise_server_exceptions=False)
    missing = client.get("/raise/per_1")
    assert missing.status_code == 404 and missing.headers["content-type"] == "application/problem+json"
    assert missing.json() == {
        "type": "https://x/not-found",
        "title": "Person not found",
        "status": 404,
        "detail": "No person with id per_1.",
        "instance": "/raise/per_1",
    }
    assert client.get("/raise/busy").json()["again"] == 5
    assert client.get("/raise/page").text == "page"
    bug = client.get("/raise/bug")
    assert bug.status_code == 500 and "secret" not in bug.text
    wrong = client.get("/raise/x?number=y")
    assert wrong.status_code == 422 and wrong.json()["errors"][0]["location"] == "query.number"
    assert client.get("/nowhere").json()["type"] == "https://x/not-found"
    assert client.post("/raise/x").json()["title"] == "Method not allowed"
