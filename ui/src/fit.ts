/**
 * Fit to screen, as in AstrologyStudio: the app scales itself to the window, a little smaller on
 * a small laptop (down to 80%) and larger on a big screen (up to 140%), so every screen shows in
 * full with nothing cut off and nothing lost in empty space. It follows the window as it's
 * resized. Phones (760px wide or narrower) are left at their own size, and printing is always at
 * 100%. Someone who'd rather have a set size (90% to 130%) picks one under Text size in
 * StudioHub's Appearance; it's kept for this browser in the `studio_text_size` cookie, so the hub
 * and every app on the address follow it.
 *
 * How: the body is scaled with CSS zoom. Two things then need care.
 * - Window units. Browsers disagree on whether vh and vw grow with the zoom, so styles use
 *   `calc(100 * var(--ui-vh, 1dvh))` and `calc(100 * var(--ui-vw, 1vw))`: while the app is
 *   scaled, these hold the window's height and width in the app's own pixels.
 * - Positions read from the screen (getBoundingClientRect, a pointer's clientX/Y) are in the
 *   window's pixels; sizes set in styles are in the app's. `toCss()` turns one into the other.
 */

import { useEffect, useState } from 'preact/hooks';

export type TextSize = 0 | 90 | 100 | 115 | 130;
/** 0 is Fit to screen; the others are percentages. */
export const TEXT_SIZES: readonly [TextSize, string][] = [
  [0, 'Fit to screen'], [90, 'Smaller (90%)'], [100, 'Normal'], [115, 'Larger (115%)'], [130, 'Largest (130%)'],
];

/** The size the screens are designed at: Fit to screen scales the app so this fills the window. */
export const DESIGN = { width: 1400, height: 900 } as const;
export const ZOOM_MIN = 0.8;
export const ZOOM_MAX = 1.4;
/** At this width or narrower the app has its phone layout and isn't scaled. */
export const PHONE = 760;

const COOKIE = 'studio_text_size';
const CHANGED = 'studiozoom';

const isSize = (v: unknown): v is TextSize => v === 0 || v === 90 || v === 100 || v === 115 || v === 130;

/** The Text size chosen in this browser (0: Fit to screen). */
export function textSize(): TextSize {
  if (typeof document === 'undefined') return 0;
  const m = /(?:^|;\s*)studio_text_size=(\d+)/.exec(document.cookie);
  const v = m ? Number(m[1]) : 0;
  return isSize(v) ? v : 0;
}

/** How much the app is scaled in a window this size: the chosen size, or what fits. */
export function zoomFor(size: TextSize, width: number, height: number): number {
  if (size) return size / 100;
  if (width <= PHONE) return 1;
  const fit = Math.min(width / DESIGN.width, height / DESIGN.height);
  return Math.round(Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, fit)) * 20) / 20;
}

/** How much the app is scaled right now (1 at 100%). */
export function zoom(): number {
  if (typeof document === 'undefined' || !document.body) return 1;
  return parseFloat(document.body.style.zoom) || 1;
}

/** Window pixels per app pixel, measured, so it's right in every browser. */
export function screenScale(): number {
  if (typeof document === 'undefined' || !document.body) return 1;
  const body = document.body;
  const css = body.offsetWidth;
  if (!css) return zoom();
  return body.getBoundingClientRect().width / css || 1;
}

/** A length measured on the screen (a rect, a pointer), in the app's own pixels, for a style. */
export const toCss = (windowPx: number): number => windowPx / screenScale();

let printing = false;
let started = false;
let when: () => boolean = () => true;

function apply(): void {
  const body = document.body;
  if (!body) return;
  const z = printing || !when() ? 1 : zoomFor(textSize(), innerWidth, innerHeight);
  (body.style as CSSStyleDeclaration & { zoom: string }).zoom = z === 1 ? '' : String(z);
  const root = document.documentElement.style;
  root.setProperty('--zoom', String(z));
  if (z === 1) {
    root.removeProperty('--ui-vh');
    root.removeProperty('--ui-vw');
  } else {
    // innerHeight is in the window's pixels; the app's are bigger or smaller by the zoom.
    root.setProperty('--ui-vh', `${innerHeight / z / 100}px`);
    root.setProperty('--ui-vw', `${document.documentElement.clientWidth / z / 100}px`);
  }
  dispatchEvent(new CustomEvent(CHANGED, { detail: z }));
}

let channel: BroadcastChannel | null = null;

/** At start-up, after startTheme(): scale the app to the window and keep it that way.
 * `when` leaves some screens at their own size (say, a booking page shown on someone's website);
 * call `refit()` when moving between them. */
export function startFit(options: { when?: () => boolean } = {}): void {
  if (typeof window === 'undefined' || started) return;
  started = true;
  if (options.when) when = options.when;
  if (document.body) apply();
  else addEventListener('DOMContentLoaded', apply, { once: true });
  addEventListener('resize', apply);
  const print = (on: boolean) => () => { printing = on; apply(); };
  addEventListener('beforeprint', print(true));
  addEventListener('afterprint', print(false));
  matchMedia('print').addEventListener?.('change', (e) => { printing = e.matches; apply(); });
  // A Text size chosen in another tab (StudioHub's Appearance) applies here too.
  if (typeof BroadcastChannel === 'function') {
    channel = new BroadcastChannel(COOKIE);
    channel.addEventListener('message', apply);
  }
}

/** Work the zoom out again now. */
export function refit(): void {
  if (typeof document !== 'undefined') apply();
}

/** Choose the Text size for this browser, here and in every open tab of the hub and its apps. */
export function setTextSize(size: TextSize): void {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = size
    ? `${COOKIE}=${size}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`
    : `${COOKIE}=; Path=/; Max-Age=0; SameSite=Lax${secure}`;
  apply();
  (channel ?? (typeof BroadcastChannel === 'function' ? new BroadcastChannel(COOKIE) : null))?.postMessage(size);
}

/** The Text size and a way to change it. */
export function useTextSize(): [TextSize, (size: TextSize) => void] {
  const [size, setSize] = useState<TextSize>(textSize);
  useEffect(() => {
    const follow = () => setSize(textSize());
    addEventListener(CHANGED, follow);
    return () => removeEventListener(CHANGED, follow);
  }, []);
  return [size, (next) => { setTextSize(next); setSize(next); }];
}

/** Re-renders when the zoom changes, and returns it: for code that measures the screen. */
export function useZoom(): number {
  const [z, setZ] = useState(zoom);
  useEffect(() => {
    const follow = () => setZ(zoom());
    addEventListener(CHANGED, follow);
    return () => removeEventListener(CHANGED, follow);
  }, []);
  return z;
}
