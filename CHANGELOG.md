# Changelog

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
