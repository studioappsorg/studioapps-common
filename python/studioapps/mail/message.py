"""A message, as every sender takes it."""

from __future__ import annotations

from dataclasses import dataclass, field
from email.message import EmailMessage
from email.utils import formataddr, make_msgid
from typing import Any


class MailError(Exception):
    """Sending failed. `retry` says whether trying again later might work."""

    def __init__(self, message: str, *, retry: bool = True) -> None:
        super().__init__(message)
        self.retry = retry


@dataclass
class Message:
    to: str
    subject: str
    text: str
    html: str | None = None
    from_name: str = ""
    from_email: str = ""
    reply_to: str = ""
    headers: dict[str, str] = field(default_factory=dict)
    template: str = ""
    """For hub mode: a Notifications template in Campaign to use, if there's one."""
    data: dict[str, Any] = field(default_factory=dict)
    """Merge data for `template`."""

    def to_email(self) -> EmailMessage:
        msg = EmailMessage()
        msg["From"] = formataddr((self.from_name, self.from_email)) if self.from_name else self.from_email
        msg["To"] = self.to
        msg["Subject"] = self.subject
        domain = self.from_email.rsplit("@", 1)[-1] if "@" in self.from_email else None
        msg["Message-ID"] = make_msgid(domain=domain)
        if self.reply_to:
            msg["Reply-To"] = self.reply_to
        for name, value in self.headers.items():
            if "\n" in value or "\r" in value:
                raise MailError(f"Header {name} can't contain a line break", retry=False)
            msg[name] = value
        msg.set_content(self.text)
        if self.html:
            msg.add_alternative(self.html, subtype="html")
        return msg

    def to_json(self) -> dict[str, Any]:
        return {
            "to": self.to, "subject": self.subject, "text": self.text, "html": self.html,
            "from_name": self.from_name, "from_email": self.from_email, "reply_to": self.reply_to,
            "headers": self.headers, "template": self.template, "data": self.data,
        }  # fmt: skip

    @classmethod
    def from_json(cls, data: dict[str, Any]) -> Message:
        return cls(**{k: v for k, v in data.items() if k in cls.__dataclass_fields__})
