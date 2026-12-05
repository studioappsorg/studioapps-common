"""Ways to send: an SMTP server, or StudioHub in hub mode."""

from __future__ import annotations

import json
import smtplib
import ssl
import urllib.error
import urllib.request
from typing import Protocol

from ..settings import Sending
from .message import MailError, Message


class Sender(Protocol):
    def send(self, message: Message) -> None: ...


class SmtpSender:
    def __init__(self, host: str, port: int = 587, security: str = "starttls", username: str = "",
                 password: str = "", timeout: float = 20) -> None:  # fmt: skip
        self.host, self.port, self.security = host, port, security
        self.username, self.password, self.timeout = username, password, timeout

    def send(self, message: Message) -> None:
        context = ssl.create_default_context()
        try:
            if self.security == "tls":
                server: smtplib.SMTP = smtplib.SMTP_SSL(
                    self.host, self.port, context=context, timeout=self.timeout
                )
            else:
                server = smtplib.SMTP(self.host, self.port, timeout=self.timeout)
            with server:
                if self.security == "starttls":
                    server.starttls(context=context)
                if self.username:
                    server.login(self.username, self.password)
                server.send_message(message.to_email())
        except smtplib.SMTPAuthenticationError as exc:
            raise MailError("The mail server didn't accept the username or password", retry=False) from exc
        except smtplib.SMTPRecipientsRefused as exc:
            raise MailError(f"The mail server refused {message.to}", retry=False) from exc
        except (OSError, smtplib.SMTPException) as exc:
            raise MailError(f"Couldn't send through {self.host}: {exc}") from exc


def smtp_sender(sending: Sending) -> SmtpSender:
    """The sender for the shared `sending` section's SMTP server."""
    if sending.method != "smtp" or not sending.smtp.host:
        raise MailError("Sending email isn't set up yet", retry=False)
    s = sending.smtp
    return SmtpSender(s.host, s.port, s.security, s.username, s.password)


class HubSender:
    """Hands messages to StudioHub (`POST /_hub/api/apps/{app}/accounts/{account}/mail`), which
    sends them with the account's sending settings. Uses the app's install credential."""

    def __init__(self, hub_url: str, app: str, account: str, credential: str, timeout: float = 15) -> None:
        self.url = f"{hub_url.rstrip('/')}/_hub/api/apps/{app}/accounts/{account}/mail"
        self.credential, self.timeout = credential, timeout

    def send(self, message: Message) -> None:
        request = urllib.request.Request(
            self.url,
            data=json.dumps(message.to_json()).encode(),
            headers={"Authorization": f"Bearer {self.credential}", "Content-Type": "application/json"},
            method="POST",
        )
        try:
            with urllib.request.urlopen(request, timeout=self.timeout) as response:  # noqa: S310 (our hub)
                response.read()
        except urllib.error.HTTPError as exc:
            retry = exc.code >= 500 or exc.code == 429
            raise MailError(f"StudioHub didn't take the message ({exc.code})", retry=retry) from exc
        except (OSError, urllib.error.URLError) as exc:
            raise MailError(f"Couldn't reach StudioHub: {exc}") from exc
