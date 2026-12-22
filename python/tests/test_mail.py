import sqlite3
from datetime import UTC, datetime, timedelta

import pytest

from studioapps.mail import Inline, MailError, MailQueue, Message, smtp_sender
from studioapps.settings import Sending


class FakeSender:
    def __init__(self, fail: list[MailError | None]) -> None:
        self.fail = fail
        self.sent: list[Message] = []

    def send(self, message: Message) -> None:
        problem = self.fail.pop(0) if self.fail else None
        if problem:
            raise problem
        self.sent.append(message)


def message(**extra: str) -> Message:
    return Message(
        to="sam@example.com", subject="Your invoice", text="Thanks!", from_email="hi@acme.test", **extra
    )


def test_message_builds_an_email() -> None:
    email = message(from_name="Acme Bakery", reply_to="accounts@acme.test").to_email()
    assert email["From"] == "Acme Bakery <hi@acme.test>" and email["Reply-To"] == "accounts@acme.test"
    assert "@acme.test>" in email["Message-ID"]
    with pytest.raises(MailError):
        Message(to="a@b.c", subject="x", text="y", headers={"X-Bad": "a\r\nBcc: evil@x"}).to_email()
    assert Message.from_json(message().to_json()) == message()


def test_queue_retries_then_sends() -> None:
    queue = MailQueue(sqlite3.connect(":memory:"))
    queue.create()
    start = datetime(2026, 12, 5, tzinfo=UTC)
    queue.add(message(), start)
    sender = FakeSender([MailError("down")])
    assert queue.send_due(sender, start) == 0
    assert queue.send_due(sender, start + timedelta(seconds=30)) == 0  # not due yet
    assert queue.send_due(sender, start + timedelta(seconds=61)) == 1
    assert [m.to for m in sender.sent] == ["sam@example.com"]


def test_queue_gives_up_on_permanent_errors() -> None:
    queue = MailQueue(sqlite3.connect(":memory:"))
    queue.create()
    queue.add(message())
    queue.send_due(FakeSender([MailError("refused", retry=False)]))
    assert [(to, err) for _, to, err in queue.failed()] == [("sam@example.com", "refused")]


def test_smtp_sender_needs_settings() -> None:
    with pytest.raises(MailError):
        smtp_sender(Sending())
    sending = {"method": "smtp", "smtp": {"host": "smtp.acme.test", "port": 465, "security": "tls"}}
    sender = smtp_sender(Sending.model_validate(sending))
    assert (sender.host, sender.port, sender.security) == ("smtp.acme.test", 465, "tls")


def test_attachments_travel_as_json_and_go_in_the_email() -> None:
    from studioapps.mail import Attachment

    pdf = b"%PDF-1.4 invoice"
    sent = message(attachments=[Attachment("INV-0001.pdf", pdf)])  # type: ignore[arg-type]
    again = Message.from_json(sent.to_json())
    assert again == sent
    parts = [p for p in again.to_email().iter_attachments()]
    assert [(p.get_filename(), p.get_content_type(), p.get_content()) for p in parts] == [
        ("INV-0001.pdf", "application/pdf", pdf)
    ]
    with pytest.raises(MailError):
        message(attachments=[Attachment("../x.pdf", pdf)]).to_email()  # type: ignore[arg-type]
    with pytest.raises(MailError):
        Message.from_json({**sent.to_json(), "attachments": [{"filename": "a", "content": "not base64!"}]})


def test_inline_pictures_travel_in_the_email() -> None:
    logo = b"\x89PNG\r\n\x1a\nlogo"
    message = Message(
        to="a@example.com", subject="Hi", text="Hi", html='<img src="cid:logo.1@app">',
        inline=[Inline("logo.1@app", logo)], designed=True,
    )  # fmt: skip
    again = Message.from_json(message.to_json())
    assert again.designed and again.inline[0].content == logo and again.inline[0].cid == "logo.1@app"
    email = again.to_email()
    page = email.get_body(preferencelist=("html",))
    assert page is not None
    related = [p for p in email.walk() if p.get_content_type() == "multipart/related"]
    assert related, "the picture sits beside the HTML"
    pictures = [p for p in email.walk() if p.get_content_type() == "image/png"]
    assert pictures[0]["Content-ID"] == "<logo.1@app>" and pictures[0].get_payload(decode=True) == logo
    assert Message.from_json({"to": "a@b.c", "subject": "s", "text": "t"}).inline == []


def test_inline_must_be_a_picture_with_a_plain_id() -> None:
    bad = Message(to="a@b.c", subject="s", text="t", html="<p>x</p>", inline=[Inline("x y", b"1")])
    with pytest.raises(MailError):
        bad.to_email()
    bad = Message(to="a@b.c", subject="s", text="t", html="<p>x</p>", inline=[Inline("x", b"1", "text/html")])
    with pytest.raises(MailError):
        bad.to_email()
