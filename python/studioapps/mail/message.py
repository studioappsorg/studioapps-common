"""A message, as every sender takes it."""

from __future__ import annotations

import base64
import binascii
import re
from dataclasses import dataclass, field
from email.message import EmailMessage
from email.utils import formataddr, make_msgid
from typing import Any


class MailError(Exception):
    """Sending failed. `retry` says whether trying again later might work."""

    def __init__(self, message: str, *, retry: bool = True) -> None:
        super().__init__(message)
        self.retry = retry


MAX_ATTACHMENTS = 10 * 1024 * 1024
"""All of a message's attachments together, in bytes: what most mail servers take."""


@dataclass
class Attachment:
    filename: str
    content: bytes
    content_type: str = "application/pdf"

    def to_json(self) -> dict[str, str]:
        return {
            "filename": self.filename,
            "content_type": self.content_type,
            "content": base64.b64encode(self.content).decode(),
        }

    @classmethod
    def from_json(cls, data: dict[str, Any]) -> Attachment:
        try:
            content = base64.b64decode(str(data.get("content", "")), validate=True)
        except (binascii.Error, ValueError) as exc:
            raise MailError("An attachment isn't valid base64", retry=False) from exc
        return cls(
            str(data.get("filename", "attachment")),
            content,
            str(data.get("content_type") or "application/octet-stream"),
        )


_CID = re.compile(r"^[A-Za-z0-9._@-]{1,100}$")


@dataclass
class Inline:
    """A picture shown in the HTML itself (a logo), carried in the email rather than fetched from
    elsewhere, so it shows straight away: the HTML refers to it as `cid:<cid>`."""

    cid: str
    content: bytes
    content_type: str = "image/png"

    def to_json(self) -> dict[str, str]:
        return {
            "cid": self.cid,
            "content_type": self.content_type,
            "content": base64.b64encode(self.content).decode(),
        }

    @classmethod
    def from_json(cls, data: dict[str, Any]) -> Inline:
        try:
            content = base64.b64decode(str(data.get("content", "")), validate=True)
        except (binascii.Error, ValueError) as exc:
            raise MailError("An inline picture isn't valid base64", retry=False) from exc
        return cls(str(data.get("cid", "")), content, str(data.get("content_type") or "image/png"))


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
    attachments: list[Attachment] = field(default_factory=list)
    """Files to attach, such as an invoice's PDF. Up to 10 MB in all."""
    inline: list[Inline] = field(default_factory=list)
    """Pictures the HTML shows as cid:<cid> (a logo), carried in the email. Count towards the 10 MB."""
    designed: bool = False
    """The HTML is a whole email in the business's look already: StudioHub sends it as it is,
    rather than putting it in its own layout."""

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
        if self.html and self.inline:
            page = msg.get_body(preferencelist=("html",))
            for picture in self.inline:
                if not _CID.match(picture.cid):
                    raise MailError(f"Inline picture id {picture.cid!r} isn't allowed", retry=False)
                main, _, sub = picture.content_type.partition("/")
                if main != "image" or not sub:
                    raise MailError("Only pictures can be shown inline", retry=False)
                assert page is not None
                page.add_related(
                    picture.content, maintype=main, subtype=sub, cid=f"<{picture.cid}>", disposition="inline"
                )
        files = sum(len(a.content) for a in self.attachments) + sum(len(p.content) for p in self.inline)
        if files > MAX_ATTACHMENTS:
            raise MailError("The attachments are over 10 MB", retry=False)
        for attachment in self.attachments:
            if "/" in attachment.filename or "\\" in attachment.filename or "\n" in attachment.filename:
                raise MailError(f"Attachment name {attachment.filename!r} isn't allowed", retry=False)
            main, _, sub = attachment.content_type.partition("/")
            msg.add_attachment(
                attachment.content, maintype=main or "application", subtype=sub or "octet-stream",
                filename=attachment.filename,
            )  # fmt: skip
        return msg

    def to_json(self) -> dict[str, Any]:
        return {
            "to": self.to, "subject": self.subject, "text": self.text, "html": self.html,
            "from_name": self.from_name, "from_email": self.from_email, "reply_to": self.reply_to,
            "headers": self.headers, "template": self.template, "data": self.data,
            "attachments": [a.to_json() for a in self.attachments],
            "inline": [p.to_json() for p in self.inline], "designed": self.designed,
        }  # fmt: skip

    @classmethod
    def from_json(cls, data: dict[str, Any]) -> Message:
        fields = {
            k: v
            for k, v in data.items()
            if k in cls.__dataclass_fields__ and k not in ("attachments", "inline")
        }
        files = [Attachment.from_json(a) for a in data.get("attachments") or [] if isinstance(a, dict)]
        pictures = [Inline.from_json(p) for p in data.get("inline") or [] if isinstance(p, dict)]
        fields["designed"] = bool(fields.get("designed", False))
        return cls(**fields, attachments=files, inline=pictures)
