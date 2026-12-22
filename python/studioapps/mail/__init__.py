"""Sending email the same way in every Studio app and StudioHub (design §5.3).

- `Message`: what to send.
- `smtp_sender(sending)`: sends through an SMTP server from the shared `sending` section.
  Providers' own APIs stay in Campaign for bulk sending; transactional mail uses SMTP, which
  every provider also offers.
- `HubSender`: in hub mode, hands the message to StudioHub, which sends it with the account's
  settings (and through Campaign's Notifications when Campaign is installed).
- `MailQueue`: a small queue in the app's own database, retried with back-off, so a message
  isn't lost while the mail server or the hub is unreachable.
"""

from __future__ import annotations

from .message import Attachment, Inline, MailError, Message
from .queue import MailQueue
from .senders import HubSender, Sender, SmtpSender, smtp_sender

__all__ = [
    "Attachment",
    "HubSender",
    "Inline",
    "MailError",
    "MailQueue",
    "Message",
    "Sender",
    "SmtpSender",
    "smtp_sender",
]
