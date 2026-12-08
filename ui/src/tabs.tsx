/**
 * A screen's parts, one at a time, so nothing has to be scrolled to. Each tab has its own
 * address, so links, reloads and the back button work. A tab that's been opened stays as it was
 * left, half-typed forms included, while its screen is open.
 */

import type { ComponentChildren } from 'preact';
import { useEffect, useRef } from 'preact/hooks';
import { config } from './config';
import { isPlainClick } from './link';

/** `href` is within the app: `basePath` is added for you. It can end in ?tab=… */
export type Tab = [href: string, label: string, render: () => ComponentChildren];

/** Which tab an address opens: the one it names exactly, else the one at its path, else the first. */
export function tabAt(hrefs: string[], address: string): string {
  const path = address.split('?')[0];
  return hrefs.find((h) => h === address) ?? hrefs.find((h) => h === path) ?? hrefs[0]!;
}

/** `address` is where the app is now, path and query, without `basePath`. */
export function Tabs({ label, tabs, address }: { label: string; tabs: Tab[]; address: string }) {
  const here = tabAt(tabs.map(([href]) => href), address);
  const opened = useRef(new Set<string>());
  opened.current.add(here);
  // Two tabs can have a field with the same label, so the same id. Each label is around its own
  // field: without `for`, it belongs to that one and never to a hidden tab's.
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const own = () => box.current?.querySelectorAll('label[for]').forEach((l) => l.querySelector('input, select, textarea') && l.removeAttribute('for'));
    const watch = new MutationObserver(own);
    own();
    watch.observe(box.current!, { childList: true, subtree: true });
    return () => watch.disconnect();
  }, []);
  return (
    <div class="ui-tabpage" ref={box}>
      <nav class="ui-tabs" aria-label={label}>
        {tabs.map(([href, name]) => (
          <a key={href} href={config.basePath + href} class={`ui-tab${href === here ? ' is-active' : ''}`} aria-current={href === here ? 'page' : undefined}
             onClick={(event) => {
               if (!config.navigate || !isPlainClick(event)) return;
               event.preventDefault();
               config.navigate(href);
             }}>
            {name}
          </a>
        ))}
      </nav>
      {tabs.map(([href, , render]) => opened.current.has(href) && (
        <div key={href} class="ui-tabpage__page" hidden={href !== here}>{render()}</div>
      ))}
    </div>
  );
}
