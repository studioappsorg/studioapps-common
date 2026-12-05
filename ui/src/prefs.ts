/**
 * Remembered choices: how you left a screen is how you find it next time.
 *
 * Stored as cookies named `<prefsPrefix><key>`, a year at a time, scoped to the app's base path,
 * so two apps on one address don't overwrite each other's choices. Each value is checked when
 * read, so a stale or edited value falls back to the default instead of breaking a screen.
 * If cookies are blocked, choices last for the visit.
 */

import { useEffect, useState } from 'preact/hooks';
import { config } from './config';

const MAX_AGE = 60 * 60 * 24 * 365;
const CHANGED = 'studioapps:pref-changed';

let channel: BroadcastChannel | null | undefined;
function prefsChannel(): BroadcastChannel | null {
  if (channel === undefined) {
    channel = typeof BroadcastChannel === 'function' ? new BroadcastChannel(`${config.prefsPrefix}prefs`) : null;
  }
  return channel;
}

/** Choices made while cookies are blocked, so they still last for the visit. */
const memory = new Map<string, string>();

function readCookie(key: string): string | null {
  if (typeof document === 'undefined') return null;
  const name = config.prefsPrefix + key + '=';
  for (const part of document.cookie.split(';')) {
    const item = part.trim();
    if (item.startsWith(name)) {
      try {
        return decodeURIComponent(item.slice(name.length));
      } catch {
        return null;
      }
    }
  }
  return null;
}

function writeCookie(key: string, raw: string): void {
  if (typeof document === 'undefined') return;
  try {
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    const path = config.basePath || '/';
    document.cookie = `${config.prefsPrefix}${key}=${encodeURIComponent(raw)}; Path=${path}; Max-Age=${MAX_AGE}; SameSite=Lax${secure}`;
  } catch {
    // Cookies blocked: the in-memory copy keeps it for this visit.
  }
}

function readRaw(key: string): string | null {
  return memory.get(key) ?? readCookie(key);
}

export function getPref<T>(key: string, fallback: T, valid: (value: unknown) => value is T): T {
  const raw = readRaw(key);
  if (raw === null) return fallback;
  try {
    const value: unknown = JSON.parse(raw);
    return valid(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

export function hasPref(key: string): boolean {
  return readRaw(key) !== null;
}

export function setPref(key: string, value: unknown): void {
  const raw = JSON.stringify(value);
  memory.set(key, raw);
  writeCookie(key, raw);
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent(CHANGED, { detail: key }));
  prefsChannel()?.postMessage(key);
}

/** Like useState, but remembered. Other screens using the key, in this tab or another, follow it. */
export function usePref<T>(key: string, fallback: T, valid: (value: unknown) => value is T): [T, (value: T) => void] {
  const [value, setValue] = useState<T>(() => getPref(key, fallback, valid));
  useEffect(() => {
    const reload = () => setValue(getPref(key, fallback, valid));
    const sameTab = (e: Event) => (e as CustomEvent<string>).detail === key && reload();
    const otherTab = (e: MessageEvent) => {
      if (e.data !== key) return;
      memory.delete(key); // the other tab wrote the cookie; read it fresh
      reload();
    };
    window.addEventListener(CHANGED, sameTab);
    prefsChannel()?.addEventListener('message', otherTab);
    return () => {
      window.removeEventListener(CHANGED, sameTab);
      prefsChannel()?.removeEventListener('message', otherTab);
    };
  }, [key]);
  return [value, (next: T) => {
    setValue(next);
    setPref(key, next);
  }];
}

export const oneOf = <T extends string>(...options: T[]) =>
  (value: unknown): value is T => typeof value === 'string' && (options as string[]).includes(value);
export const isBoolean = (value: unknown): value is boolean => typeof value === 'boolean';
export const isString = (value: unknown): value is string => typeof value === 'string';
