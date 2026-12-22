# Changelog

## 0.9.0 — 22 Dec 2026

- **Pictures inside an email** (`Message.inline`, `Inline`): a logo the HTML shows as
  `cid:<id>` travels in the email itself (multipart/related), so it shows straight away, also in
  mail apps that hold back pictures fetched from elsewhere. It goes through `HubSender` and
  StudioHub's queue like attachments do.
- **`Message.designed`**: the HTML is already a whole email in the business's look, so StudioHub
  sends it as it is instead of putting it inside its own layout.

## 0.8.0 — 18 Dec 2026

- **`ToolRail`**: a toolbar down the right-hand side, in place of the right panel, with one large
  button for each part of an app (an icon, its name, an optional count), the current one
  highlighted. Pass it as `<Workspace rail={…}>`: it shows at every width on a computer, beside
  the page (the left panel still comes and goes as before), and on a phone it's a bar along the
  bottom. First used by Inbox for Mail, Calendar and Files.

## 0.7.0 — 18 Dec 2026

Fit to screen, as in AstrologyStudio: every app sizes itself to the screen it's on.

- **`startFit()`** (call it after `startTheme()`): the app scales itself to the window, a little
  smaller on a small laptop (down to 80%) and larger on a big screen (up to 140%), designed at
  1400 × 900, so a screen shows in full with nothing cut off and nothing lost in empty space. It
  follows the window as it's resized. Phones (760px or narrower) keep their own size, and printing
  is always at 100%. Scaled up, the app is never narrower than 1400px of its own, so the side
  panels still fit beside the page.
- **Text size:** `useTextSize()`, `setTextSize()` and `TEXT_SIZES` (Fit to screen, 90%, Normal,
  115%, 130%), kept for the browser in the `studio_text_size` cookie, so the hub and every app on
  the address follow one choice, in every open tab.
- **Window units:** while scaled, `--ui-vh` and `--ui-vw` hold 1% of the window in the app's own
  pixels (browsers disagree on whether vh and vw grow with the zoom). Write
  `calc(100 * var(--ui-vh, 1dvh))` rather than `100dvh`. The kit's own styles do.
- **`toCss()`**, `screenScale()`, `zoom()` and `useZoom()`: turn a length read from the screen
  (a rect, a pointer) into the app's pixels. The splitters and `Pages` use them, so dragging a
  panel edge and the number of rows that fit stay right at any size.

## 0.6.0 — 16 Dec 2026

For StudioHub iteration F10: one customer sign-in.

- **`studioapps.customers`:** customer accounts kept apart from staff (their own tables and cookie,
  `studio_customer`), in a `realm` ("" standalone; the account's id in a hub). Magic links by email
  (which also make the account the first time, and are how a forgotten password is recovered),
  passwords (scrypt), passkeys (with `studioapps.auth`), 30-day sessions holding only token hashes,
  and only on-site `next` paths. `export_customers()` and `import_customers()` move customers into a
  hub with their password hashes and passkeys, merging by email; a dry run gives the owner's summary.
- **`studioapps.customers.pages`:** the branded sign-in page (the business's name, colour and logo),
  plain HTML that works without JavaScript.

## 0.5.0 — 16 Dec 2026

For StudioHub iteration F9: two-step sign-in and passkeys.

- **`studioapps.auth`** (Python):
  - `totp`: authenticator-app secrets, the `otpauth://` address and its QR code as SVG, and checking
    a 6-digit code (a step either side) that refuses a code already used.
  - `recovery`: 10 one-use codes, shown once, kept as hashes, matched however they're typed.
  - `passkeys`: WebAuthn registration and sign-in options and checks, wrapping the `webauthn` package,
    with errors in words.
  - QR codes and passkeys need the new `auth` extra: `studioapps-common[auth]` (segno, webauthn).
- **@studioapps/ui:** `passkeysSupported()`, `createPasskey()` and `usePasskey()` turn the server's
  WebAuthn options into a call to the device and its answer back into JSON, in browsers with or
  without the built-in JSON helpers.

## 0.4.1 — 10 Dec 2026

- **Lists in popups fill the popup.** `Pages` and `ServerPages` inside a `<dialog>` showed only 3
  rows; they now show as many as fit the popup at its tallest, measured from the real rows, with
  page buttons only when they're needed. Nothing in the popup scrolls, even when a message appears
  above the list or a card's bottom margin pokes out.

## 0.4.0 — 9 Dec 2026

What every app had its own copy of, once, with tests of its own. Nothing changed in the UI kit.

- **`studioapps.hub`:** running behind StudioHub: `GatewayOnly` (who's let in), `HubKeys` (checking
  the hub's signed calls), `report_started` and `get_json`. A malformed token is always a 401; in the
  apps' copies some were a 500.
- **`studioapps.common.db`:** SQLite connections, transactions and migrations. A migration can
  rebuild a table without losing the rows that point to it, which only Contact's and Members'
  copies could.
- **`studioapps.common.ids`:** ids always in the order they were made, even in the same millisecond.
- **`studioapps.common.problems`:** errors as problem details.
- FastAPI and cryptography are now needed; every app and StudioHub has them already.

## 0.3.0 — 8 Dec 2026

An app, not a web site: what StudioHub 0.9 does, for every app.

- **`app.css`** (load after `ui.css`): with `class="shell shell--app"` the window doesn't scroll on a
  computer, and every panel in the middle is the same width. Adding the file changes nothing by itself.
- **`Tabs`:** a screen's parts, each with its own address, keeping half-typed forms.
- **`Pages`** and **`ServerPages`:** as many rows as fit the window, with back, next and jump to a page.
- **`Modal`** and **`Steps`:** a box over the page, and doing something a step at a time.
- **`AppIcon`** and **`Tip`:** each app's icon, and words that show when pointed at.
- `.opposite`: words beside a button go to the other end of its row.

Nothing changed in the Python packages.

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
