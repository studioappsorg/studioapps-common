"""Shared by every Studio app and StudioHub.

The pieces live beside this module in the `studioapps` namespace:

- `studioapps.settings`: the shared business settings sections (from 0.2.0)
- `studioapps.mail`: sending email (from 0.2.0)
- `studioapps.auth`: two-step sign-in and passkeys (from 0.3.0)
- `studioapps.customers`: customer sign-in (from 0.4.0)

Each app pins one release, so standalone apps and the hub run the same code.
"""

__version__ = "0.2.1"
