# studioapps-common

Code shared by every Studio app and StudioHub, so standalone apps and the hub run the same code
and look the same. MIT licensed.

| Folder | Package | What's in it |
| --- | --- | --- |
| `ui/` | `@studioapps/ui` | The toolbar, side panels, settings locks, form parts and the linen/navy theme |
| `python/` | `studioapps-common` | `studioapps.settings`, `.mail`, `.hub`, `.common` (database, ids, errors), `.auth`, `.customers` |

## Using it in an app

Nothing to log in to: install from this public repo's releases, and pin the version.

**Python** (`pyproject.toml`):

```toml
dependencies = [
  "studioapps-common @ git+https://github.com/studioappsorg/studioapps-common@v0.1.0#subdirectory=python",
]
```

The packages join the shared `studioapps` namespace beside the app's own (`studioapps.campaign`,
`studioapps.ledger`, …), so never add `studioapps/__init__.py` anywhere.

**Web app** (`package.json`):

```json
"dependencies": {
  "@studioapps/ui": "https://github.com/studioappsorg/studioapps-common/releases/download/v0.1.0/studioapps-ui-0.1.0.tgz"
}
```

The kit ships as TypeScript source, which the app's esbuild build compiles along with its own code. At start-up:

```ts
import { configureUi, startFit, startTheme } from '@studioapps/ui';
configureUi({ navigate, prefsPrefix: 'ledger_pref_', basePath: '/ledger' });
startTheme();
startFit(); // scale to the window, as AstrologyStudio's Fit to screen
```

With `startFit()` the body is scaled to fit the window, so in the app's own styles write window
heights as `calc(100 * var(--ui-vh, 1dvh))` (and widths with `--ui-vw`), and turn positions read
from the screen (`getBoundingClientRect`, `clientX`) into the app's pixels with `toCss()` before
putting them in a style.

Copy `node_modules/@studioapps/ui/src/ui.css` beside the app's own styles (the build script can
do it) and load it first. For the window that doesn't scroll, tabs, pages of lists and
pop-up boxes, load `app.css` after it (its first lines say how). Then set the app's accent:

```css
:root { --ui-accent: #2f7a68; --ui-accent-hover: #256556; --ui-accent-soft: #e2ece2; --ui-accent-text: #236152; --ui-focus: #3f9a8433; }
```

## Working on it

```sh
cd python && python3 -m venv .venv && .venv/bin/pip install -e ".[dev]" && .venv/bin/pytest
cd ui && npm ci && npm run typecheck && npm test
```

The UI tests include a contrast check: every text colour meets WCAG AA in both themes.

## Releasing

Set the same version in `python/pyproject.toml`, `python/studioapps/common/__init__.py`,
`ui/package.json` and `ui/src/index.ts` (CI checks they match), add it to `CHANGELOG.md`, and
merge. Then **Actions → Release → Run workflow**, on `main`, with the version (e.g. `0.1.0`). It
runs the checks, packs the UI kit, and creates the release and its tag with the kit attached.

Pushing a `vX.Y.Z` tag, or publishing a release on GitHub, starts the same workflow.

Design: StudioHub-Functional-Design.md (in studio_hub/docs) §3 and §16.
