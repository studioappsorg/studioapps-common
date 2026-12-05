/**
 * How the kit fits into the app using it. Call `configureUi` once at start-up, before rendering.
 *
 * - `navigate`: the app's in-app navigation. Kit links call it on a plain left click; without
 *   it they're ordinary links.
 * - `prefsPrefix`: names this app's remembered choices (panel widths, folded panels), so apps
 *   sharing one address (the hub at `/`, Ledger at `/ledger/`) keep their own.
 * - `basePath`: where the app is served, e.g. `/ledger`. Remembered choices are scoped to it.
 */

export interface UiConfig {
  navigate: ((href: string) => void) | null;
  prefsPrefix: string;
  basePath: string;
}

export const config: UiConfig = { navigate: null, prefsPrefix: 'studio_pref_', basePath: '' };

export function configureUi(options: Partial<UiConfig>): void {
  Object.assign(config, options);
  config.basePath = config.basePath.replace(/\/+$/, '');
}
