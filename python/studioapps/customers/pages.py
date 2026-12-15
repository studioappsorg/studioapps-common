# ruff: noqa: E501  (an HTML page and its styles, kept readable as written)
"""The customer's sign-in pages, branded with the business's name, colour and logo. Plain HTML
forms that work without JavaScript; passkeys add a button where the browser has them."""

from __future__ import annotations

from dataclasses import dataclass
from html import escape


@dataclass(frozen=True)
class Brand:
    business: str
    colour: str = "#1f3a5f"
    logo_url: str = ""


def _page(brand: Brand, title: str, body: str) -> str:
    colour = brand.colour if brand.colour.startswith("#") and len(brand.colour) in (4, 7) else "#1f3a5f"
    logo = f'<img src="{escape(brand.logo_url)}" alt="" class="logo">' if brand.logo_url else ""
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{escape(title)} · {escape(brand.business)}</title>
<style>
body{{margin:0;font:16px/1.5 system-ui,sans-serif;background:#f6f3ee;color:#222;display:grid;place-items:center;min-height:100vh}}
main{{background:#fff;padding:28px;border-radius:12px;box-shadow:0 2px 12px rgba(0,0,0,.08);width:min(380px,92vw)}}
h1{{font-size:1.3rem;margin:0 0 4px}} p.muted{{color:#6e6352;margin:0 0 16px}}
label{{display:block;margin:12px 0 4px;font-weight:600}} input{{width:100%;box-sizing:border-box;padding:10px;border:1px solid #ccc;border-radius:8px;font:inherit}}
button{{margin-top:16px;width:100%;padding:11px;border:0;border-radius:8px;background:{colour};color:#fff;font:inherit;font-weight:600;cursor:pointer}}
button.plain{{background:#fff;color:{colour};border:1px solid {colour}}} .note{{padding:10px;border-radius:8px;background:#eef4ee;margin:12px 0}}
.error{{padding:10px;border-radius:8px;background:#fbeaea;color:#8a1f1f;margin:12px 0}} .logo{{max-height:48px;margin-bottom:8px}} .or{{text-align:center;color:#6e6352;margin:14px 0 0}}
</style></head><body><main>{logo}{body}</main></body></html>"""


def sign_in(
    brand: Brand, *, action: str, next_path: str = "", email: str = "", error: str = "", sent: bool = False
) -> str:
    """Email and password, or a link by email (which also makes a new account)."""
    if sent:
        body = (
            f'<h1>Check your email</h1><p class="note">We\'ve sent a sign-in link to {escape(email)}.'
            " It works once, for 30 minutes.</p>"
        )
        return _page(brand, "Check your email", body)
    problem = f'<p class="error">{escape(error)}</p>' if error else ""
    hidden = f'<input type="hidden" name="next" value="{escape(next_path)}">'
    body = f"""<h1>Sign in</h1><p class="muted">{escape(brand.business)}</p>{problem}
<form method="post" action="{escape(action)}">{hidden}
<label for="email">Email</label><input id="email" name="email" type="email" autocomplete="username webauthn" required value="{escape(email)}">
<label for="password">Password <span class="muted">(leave blank to get a link by email)</span></label>
<input id="password" name="password" type="password" autocomplete="current-password">
<button type="submit">Continue</button></form>"""
    return _page(brand, "Sign in", body)


def message(brand: Brand, title: str, text: str) -> str:
    return _page(brand, title, f"<h1>{escape(title)}</h1><p>{escape(text)}</p>")
