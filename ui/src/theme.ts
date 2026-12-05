/**
 * Light or dark. The choice lives in one `studio_theme` cookie for the whole address, so the
 * hub and every app on it look the same. Until someone picks, the computer's setting decides.
 *
 * Put `themeBootScript` in the page's <head> (inline) so the theme is applied before the first
 * paint and there's no flash.
 */

import { useState } from 'preact/hooks';

export type Theme = 'light' | 'dark';

const COOKIE = 'studio_theme';

function saved(): Theme | null {
  if (typeof document === 'undefined') return null;
  const match = /(?:^|;\s*)studio_theme=([^;]*)/.exec(document.cookie);
  const value = match ? decodeURIComponent(match[1]!) : null;
  return value === 'light' || value === 'dark' ? value : null;
}

const query = () => matchMedia('(prefers-color-scheme: dark)');
const system = (): Theme => (typeof matchMedia === 'function' && query().matches ? 'dark' : 'light');

export function currentTheme(): Theme {
  return saved() ?? system();
}

/** At start-up: apply the theme, and follow the computer's setting until one is chosen. */
export function startTheme(): void {
  document.documentElement.dataset.theme = currentTheme();
  query().addEventListener('change', () => {
    if (!saved()) document.documentElement.dataset.theme = system();
  });
}

/** The current theme and a way to change it, for every app on this address. */
export function useTheme(): [Theme, (theme: Theme) => void] {
  const [theme, setTheme] = useState<Theme>(currentTheme);
  const choose = (next: Theme) => {
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${COOKIE}=${next}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    document.documentElement.dataset.theme = next;
    setTheme(next);
  };
  return [theme, choose];
}

/** Inline this in <head>: it applies the remembered theme before anything is drawn. */
export const themeBootScript =
  "try{var m=/(?:^|;\\s*)studio_theme=([^;]*)/.exec(document.cookie),t=m&&decodeURIComponent(m[1]);" +
  "if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';" +
  'document.documentElement.dataset.theme=t}catch(e){}';
