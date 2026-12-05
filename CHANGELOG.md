# Changelog

## 0.2.1 — 5 Dec 2026

For StudioHub iteration F2: Ledger's invoices go through the hub with their PDF.

- **`studioapps.mail`:** `Message.attachments` (`Attachment`: file name, content type, bytes),
  carried as base64 in `to_json()`, up to 10 MB in all. File names with slashes or line breaks
  are refused.
- `studioapps.settings` and `studioapps.mail` are marked as typed (`py.typed`), so apps' mypy
  checks them without an override.

## 0.2.0 — 5 Dec 2026

For StudioHub iteration F2 (shared business settings and email).

- **`studioapps.settings`:** the shared sections (profile, branding, regional, tax, sending, website,
  role names) as pydantic models with plain-word validation messages, and starting values by country
  (AU, NZ, US, GB, CA).
- **`SettingsStore`:** keeps the sections in the app's own SQLite database, marked as the app's or
  "from StudioHub":
  - `locked()` says when to show a field read-only;
  - `apply_from_hub()` stores what the hub sent, with its version;
  - `release_from_hub()` makes everything the app's own again when it leaves the hub;
  - secrets left blank on a save keep their stored value, and `public_view()` never shows them.
- **`studioapps.mail`:**
  - `Message`, which refuses header injection;
  - `SmtpSender` and `smtp_sender()` from the `sending` section;
  - `HubSender` for hub mode;
  - `MailQueue`, a queue in the app's database with back-off over about a day, which tells retryable
    errors from permanent ones.
- The Python package now depends on `pydantic[email]` and `tzdata`.
- `@studioapps/ui` is unchanged apart from its version.

## 0.1.0 — 5 Dec 2026

First release, for StudioHub 0.2.0 (iteration F0).

- **@studioapps/ui:** the shared look and building blocks, taken from Ledger, Campaign and StudioHub:
  - toolbar with menus, counts and disabled items
  - side panels and splitters (from Ledger), with drawers on narrower screens
  - page parts: page header, empty state with a next step, notice with an action, card, badge, status dot
  - form fields and buttons
  - `SettingsGate`, `LockedField` (owner-only and from-StudioHub locks), `ConfirmDangerous`
  - remembered choices scoped to each app
  - the shared light/dark theme cookie
- **Theme fixes for AA contrast:** muted text #7a6f5e → #6e6352, light success #237a4b → #1f7044, dark accent #3b7dd8 → #2f6bc4 (hover #2a62b5), and the brand's accent word uses the link colour. The contrast test covers every text colour in both themes.
- **Python:** the `studioapps.common` version module, and empty `settings`, `mail`, `auth` and `customers` modules in the `studioapps` namespace, ready for 0.2.0.
