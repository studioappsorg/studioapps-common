// Every text colour in ui.css meets WCAG AA (4.5:1) on the backgrounds it's used on, both themes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/ui.css', import.meta.url), 'utf8');
function tokens(selector) {
  const start = css.indexOf(selector + ' {');
  const block = css.slice(start, css.indexOf('}', start));
  const out = {};
  for (const m of block.matchAll(/--ui-([a-z-]+):\s*(#[0-9a-f]{6})/gi)) out[m[1]] = m[2];
  for (const m of block.matchAll(/--ui-([a-z-]+):\s*var\(--ui-([a-z-]+)\)/gi)) out[m[1]] = `var:${m[2]}`;
  return out;
}
const light = tokens(':root');
const resolve = (t) => { for (const k in t) while (t[k].startsWith('var:')) t[k] = t[t[k].slice(4)]; return t; };
const dark = resolve({ ...light, ...tokens(':root[data-theme="dark"]') });
resolve(light);

const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// [text, background] pairs as the styles use them.
const pairs = [
  ['text', 'bg'], ['text', 'surface'], ['text', 'surface-hover'],
  ['label', 'surface'], ['muted', 'bg'], ['muted', 'surface'], ['muted', 'surface-hover'],
  ['accent-text', 'accent-soft'], ['accent-text', 'surface'], ['link', 'surface'], ['link', 'bg'],
  ['danger', 'danger-soft'], ['danger', 'surface'], ['success', 'success-soft'], ['warning', 'warning-soft'],
];
for (const [name, theme] of [['light', light], ['dark', dark]]) {
  test(`${name}: text contrast is AA`, () => {
    for (const [fg, bg] of pairs) {
      const r = ratio(theme[fg], theme[bg]);
      assert.ok(r >= 4.5, `${name} ${fg} on ${bg}: ${r.toFixed(2)}`);
    }
  });
  test(`${name}: white on the accent (buttons, counts) is AA`, () => {
    for (const bg of ['accent', 'accent-hover']) {
      const r = ratio('#ffffff', theme[bg]);
      assert.ok(r >= 4.5, `${name} white on ${bg}: ${r.toFixed(2)}`);
    }
  });
}
