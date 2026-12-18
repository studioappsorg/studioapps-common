/**
 * Long lists, a window's worth at a time: back, next, or jump to a page. How many fit is worked
 * out from the window's height, so on a computer there's nothing to scroll.
 */

import type { ComponentChildren, RefObject } from 'preact';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { Notice } from './primitives';
import { toCss, useZoom } from './fit';

/** How many rows about `row` pixels high fit below the top of the box, with `head` for headings.
 * In a popup, as many as fit the popup at its tallest (see fitInBox). */
function useFit(row: number, head: number, count = 0, shown = 0): [RefObject<HTMLDivElement | null>, number] {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(0);
  const scale = useZoom();
  useLayoutEffect(() => {
    const at = box.current!;
    if (at.closest('dialog')) return fitInBox(at, row, count, shown, setSize);
    const pane = at.closest<HTMLElement>('.ui-tabpage__page, .content')!;
    const measure = () => {
      if (!at.offsetParent) return; // in a tab that isn't showing
      if (innerWidth <= 760) return setSize(10);
      // The screen's pixels, turned into the app's (they differ when the app is scaled to fit).
      const top = toCss(at.getBoundingClientRect().top) + pane.scrollTop;
      const room = toCss(pane.getBoundingClientRect().bottom) - top - head - 70; // 70: the page buttons
      setSize(Math.max(3, Math.floor(room / row)));
    };
    const watch = new ResizeObserver(measure);
    watch.observe(pane);
    if (at.previousElementSibling) watch.observe(at.previousElementSibling);
    measure();
    return () => watch.disconnect();
  }, [row, head, count, shown, scale]);
  // Rows can be taller than expected: if they didn't fit after all, show fewer. Something opened
  // in a row (<details>, or data-opened) is meant to be scrolled to.
  useLayoutEffect(() => {
    const at = box.current!;
    if (at.closest('dialog')) return;
    const pane = at.closest<HTMLElement>('.ui-tabpage__page, .content')!;
    const over = pane.scrollHeight - pane.clientHeight;
    if (size <= 3 || over < 2 || innerWidth <= 760 || !at.offsetParent || at.querySelector('details[open], [data-opened]')) return;
    setSize(Math.max(3, size - Math.ceil(over / (at.offsetHeight / size))));
  });
  return [box, size];
}

const PAGE_BUTTONS = 52;

/** In a popup (<dialog>) nothing should scroll: the rows showing, plus as many more as the room
 * left in the popup at its tallest, after everything else in it. Rows are measured once there
 * are some; `row` is only a first guess. Worked out as if there were no page buttons, so showing
 * or hiding them can't change the answer. Returns what stops watching. */
function fitInBox(at: HTMLElement, row: number, count: number, showing: number, setSize: (update: (now: number) => number) => void): () => void {
  const dialog = at.closest('dialog')!;
  const pane = at.closest<HTMLElement>('.ui-modal__body') ?? dialog;
  const measure = () => {
    if (!at.offsetParent) return; // in a tab that isn't showing
    if (innerWidth <= 760) return setSize(() => 10);
    const pager = at.querySelector<HTMLElement>(':scope > .ui-pager');
    const pagerHeight = pager ? pager.offsetHeight + 12 : 0;
    // Each row's real height, once some are showing (headings make it a little more: no harm).
    const each = showing ? Math.max(20, (at.offsetHeight - pagerHeight) / showing) : row;
    const tallest = parseFloat(getComputedStyle(dialog).maxHeight) || toCss(innerHeight) * 0.92;
    const top = toCss(pane.getBoundingClientRect().top);
    let bottom = top;
    for (const child of Array.from(pane.children)) bottom = Math.max(bottom, lowest(child));
    const used = bottom - top + pane.scrollTop + parseFloat(getComputedStyle(pane).paddingBottom) - pagerHeight;
    const spare = tallest - dialog.offsetHeight + (pane.clientHeight - used);
    const all = showing + Math.floor(spare / each);
    let next = count <= all ? Math.max(count, 3) : Math.max(3, showing + Math.floor((spare - PAGE_BUTTONS) / each));
    // Still scrolling (a margin not counted): one fewer for every row it's over by.
    const over = pane.scrollHeight - pane.clientHeight;
    if (over > 1) next = Math.max(3, Math.min(next, showing - Math.ceil(over / each)));
    setSize((now) => (now === next ? now : next));
  };
  // The popup, and everything in it: a message appearing above the list leaves less room.
  const watch = new ResizeObserver(measure);
  const follow = () => {
    watch.disconnect();
    watch.observe(dialog);
    for (const child of Array.from(pane.children)) watch.observe(child);
  };
  const added = new MutationObserver(follow);
  added.observe(pane, { childList: true });
  addEventListener('resize', measure);
  follow();
  measure();
  return () => {
    watch.disconnect();
    added.disconnect();
    removeEventListener('resize', measure);
  };
}

/** Where something ends, counting the bottom margins of the last things inside it (a card's
 * margin can poke out of the box it's in). */
function lowest(el: Element): number {
  let bottom = toCss(el.getBoundingClientRect().bottom);
  for (let at: Element | null = el; at; ) {
    bottom = Math.max(bottom, toCss(at.getBoundingClientRect().bottom) + (parseFloat(getComputedStyle(at).marginBottom) || 0));
    const shown: HTMLElement[] = Array.from(at.children).filter((kid): kid is HTMLElement => (kid as HTMLElement).offsetParent !== null);
    at = shown[shown.length - 1] ?? null;
  }
  return bottom;
}

export function Pager({ page, pages, total, onPage }: { page: number; pages: number; total: number; onPage: (page: number) => void }) {
  if (pages < 2) return null;
  return (
    <nav class="ui-pager" aria-label="Pages">
      <button type="button" class="btn" disabled={page === 0} onClick={() => onPage(page - 1)}>‹ Back</button>
      <label>
        Page{' '}
        <select value={page} onChange={(e) => onPage(Number(e.currentTarget.value))}>
          {Array.from({ length: pages }, (_, n) => <option key={n} value={n}>{n + 1}</option>)}
        </select>{' '}
        of {pages}
      </label>
      <button type="button" class="btn" disabled={page >= pages - 1} onClick={() => onPage(page + 1)}>Next ›</button>
      <span class="ui-pager__total">{total} in all</span>
    </nav>
  );
}

/** A list that's all here already. */
export function Pages<T>({ items, row, head = 38, children }: { items: T[]; row: number; head?: number; children: (shown: T[]) => ComponentChildren }) {
  const [page, setPage] = useState(0);
  const [showing, setShowing] = useState(0);
  const [box, size] = useFit(row, head, items.length, showing);
  const pages = Math.max(1, Math.ceil(items.length / (size || 1)));
  const here = Math.min(page, pages - 1);
  const shown = size > 0 ? Math.min(size, items.length - here * size) : 0;
  useLayoutEffect(() => setShowing(shown), [shown]);
  return (
    <div ref={box}>
      {size > 0 && children(items.slice(here * size, (here + 1) * size))}
      {size > 0 && <Pager page={here} pages={pages} total={items.length} onPage={setPage} />}
    </div>
  );
}

/** A list the server gives a page at a time: `load` gets one page of it and how many there are
 * altogether. `of` names the list (its filters, say): a new one starts at its first page. */
export function ServerPages<T>({ of, load, row, head = 38, again = 0, empty, problem = () => "Couldn't load this. Try again.", children }: {
  of: string;
  load: (limit: number, offset: number) => Promise<{ data: T[]; total: number }>;
  row: number; head?: number;
  /** Change it to load again. */
  again?: number;
  empty: ComponentChildren;
  /** Words for a failed load. */
  problem?: (error: unknown) => string;
  children: (shown: T[]) => ComponentChildren;
}) {
  const [got, setGot] = useState<{ data: T[]; total: number } | null>(null);
  const [box, size] = useFit(row, head, got?.total ?? 0, got?.data.length ?? 0);
  const [at, setAt] = useState({ of, page: 0 });
  const page = at.of === of ? at.page : 0; // a new filter starts at the beginning
  const setPage = useCallback((next: number) => setAt({ of, page: next }), [of]);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (!size) return;
    let current = true;
    load(size, page * size)
      .then((r) => {
        if (!current) return;
        setError(null);
        const last = Math.max(0, Math.ceil(r.total / size) - 1);
        if (page > last) setPage(last);
        else setGot(r);
      })
      .catch((e: unknown) => current && setError(problem(e)));
    return () => {
      current = false;
    };
  }, [of, page, size, again]);
  return (
    <div ref={box}>
      {error && <Notice tone="error">{error}</Notice>}
      {!got ? !error && <p class="muted">Loading…</p> : got.total === 0 ? empty : children(got.data.slice(0, size))}
      {got && <Pager page={page} pages={Math.max(1, Math.ceil(got.total / (size || 1)))} total={got.total} onPage={setPage} />}
    </div>
  );
}
