"""A queue of messages in the app's own database, sent with retries and back-off."""

from __future__ import annotations

import json
import sqlite3
import uuid
from datetime import UTC, datetime, timedelta

from .message import MailError, Message
from .senders import Sender

TABLE_SQL = """
CREATE TABLE IF NOT EXISTS mail_queue (
    id              TEXT PRIMARY KEY,
    message         TEXT NOT NULL,
    status          TEXT NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'sent', 'failed')),
    attempts        INTEGER NOT NULL DEFAULT 0,
    next_attempt_at TEXT NOT NULL,
    last_error      TEXT NOT NULL DEFAULT '',
    created_at      TEXT NOT NULL,
    sent_at         TEXT
);
CREATE INDEX IF NOT EXISTS mail_queue_due ON mail_queue (status, next_attempt_at);
"""

RETRY_AFTER = (60, 300, 900, 3600, 3 * 3600, 6 * 3600, 12 * 3600)
"""Seconds before each retry; after the last, the message is marked failed (about a day)."""


def _iso(moment: datetime) -> str:
    return moment.isoformat(timespec="milliseconds").replace("+00:00", "Z")


class MailQueue:
    def __init__(self, conn: sqlite3.Connection) -> None:
        self.conn = conn

    def create(self) -> None:
        self.conn.executescript(TABLE_SQL)

    def add(self, message: Message, moment: datetime | None = None) -> str:
        message.to_email()  # refuse a malformed message now, not on every retry
        at = _iso(moment or datetime.now(UTC))
        message_id = f"mail_{uuid.uuid4().hex}"
        self.conn.execute(
            "INSERT INTO mail_queue (id, message, next_attempt_at, created_at) VALUES (?, ?, ?, ?)",
            (message_id, json.dumps(message.to_json()), at, at),
        )
        return message_id

    def send_due(self, sender: Sender, moment: datetime | None = None, limit: int = 50) -> int:
        """Try the messages that are due. Returns how many were sent."""
        now = moment or datetime.now(UTC)
        rows = self.conn.execute(
            "SELECT id, message, attempts FROM mail_queue WHERE status = 'waiting' AND next_attempt_at <= ?"
            " ORDER BY next_attempt_at LIMIT ?",
            (_iso(now), limit),
        ).fetchall()
        sent = 0
        for message_id, raw, attempts in rows:
            try:
                sender.send(Message.from_json(json.loads(raw)))
            except MailError as exc:
                done = not exc.retry or attempts >= len(RETRY_AFTER)
                later = now + timedelta(seconds=RETRY_AFTER[min(attempts, len(RETRY_AFTER) - 1)])
                self.conn.execute(
                    "UPDATE mail_queue SET status = ?, attempts = ?, last_error = ?, next_attempt_at = ?"
                    " WHERE id = ?",
                    ("failed" if done else "waiting", attempts + 1, str(exc)[:500], _iso(later), message_id),
                )
                continue
            self.conn.execute(
                "UPDATE mail_queue SET status = 'sent', attempts = ?, sent_at = ?, last_error = ''"
                " WHERE id = ?",
                (attempts + 1, _iso(now), message_id),
            )
            sent += 1
        return sent

    def failed(self) -> list[tuple[str, str, str]]:
        """(id, to, error) for messages that gave up, for the app to show."""
        rows = self.conn.execute(
            "SELECT id, message, last_error FROM mail_queue WHERE status = 'failed' ORDER BY created_at DESC"
        ).fetchall()
        return [(r[0], json.loads(r[1])["to"], r[2]) for r in rows]
