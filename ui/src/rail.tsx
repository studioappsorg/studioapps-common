/**
 * A toolbar down the right-hand side, in place of the right panel: one large button for each
 * part of an app (Inbox: Mail, Calendar, Files), the current one highlighted. Give it to
 * <Workspace rail={…}>. Always showing on a computer; on a phone it's a bar along the bottom.
 * `href` is within the app: `basePath` is added for you.
 */

import type { ComponentChildren } from 'preact';
import { config } from './config';
import { isPlainClick } from './link';

export interface RailItem {
  href: string;
  label: string;
  icon: ComponentChildren;
  /** A number on the button (e.g. unread mail); none when 0. */
  count?: number;
  active?: boolean;
}

export function ToolRail({ items, label = 'Tools' }: { items: RailItem[]; label?: string }) {
  return (
    <nav class="ui-rail" aria-label={label}>
      {items.map((item) => (
        <a key={item.href} href={config.basePath + item.href} class={`ui-rail__item${item.active ? ' is-active' : ''}`}
           aria-current={item.active ? 'page' : undefined}
           onClick={(e) => {
             if (!config.navigate || !isPlainClick(e)) return;
             e.preventDefault();
             config.navigate(item.href);
           }}>
          <span class="ui-rail__icon" aria-hidden="true">{item.icon}</span>
          <span class="ui-rail__label">{item.label}</span>
          {item.count ? <span class="ui-rail__count" aria-label={`${item.count} new`}>{item.count > 99 ? '99+' : item.count}</span> : null}
        </a>
      ))}
    </nav>
  );
}
