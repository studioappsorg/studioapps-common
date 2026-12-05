/**
 * The bar across the top of every screen: the logo top left, then one horizontal toolbar that
 * reaches every section, then whatever the app puts at the end (panel buttons, the name menu).
 *
 * An item can be a link, a menu of links, or disabled with a reason: a disabled item stays
 * visible, so people know it exists and who to ask, but can't be opened (Settings for people
 * who can't change them, for example).
 */

import type { ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { Link } from './link';

export interface ToolbarLink {
  href: string;
  label: string;
  /** A number shown beside the label, such as items waiting. */
  count?: number;
  /** Other paths that count as this section, for the highlight. */
  also?: string[];
  /** A short line under the label in menus. */
  hint?: string;
  /** Shown greyed out with this reason instead of being a link. */
  disabled?: string;
}

export interface ToolbarMenu {
  label: string;
  menu: ToolbarLink[];
}

export type ToolbarItem = ToolbarLink | ToolbarMenu;

/** Is `path` within the section at `href`? `/` only matches itself. */
export function inSection(path: string, href: string, also: string[] = []): boolean {
  return [href, ...also].some((h) => (h === '/' ? path === '/' : path === h || path.startsWith(`${h}/`)));
}

export function Brand({ name, accent, href }: { name: string; accent?: string; href?: string }) {
  const mark = (
    <>
      {name}
      {accent && <span class="brand__accent">{accent}</span>}
    </>
  );
  return href ? (
    <Link href={href} class="brand brand--link" aria-label={`${name}${accent ?? ''}: home`}>
      {mark}
    </Link>
  ) : (
    <div class="brand">{mark}</div>
  );
}

function Count({ n }: { n?: number }) {
  if (!n) return null;
  return (
    <span class="app-bar__count" aria-label={`${n} waiting`}>
      {n > 99 ? '99+' : n}
    </span>
  );
}

export function DisabledItem({ label, reason, class: extra = '' }: { label: ComponentChildren; reason: string; class?: string }) {
  return (
    <span class={`app-bar__link is-disabled ${extra}`} aria-disabled="true" tabIndex={0} title={reason}>
      {label}
      <span class="tip" role="tooltip">
        {reason}
      </span>
    </span>
  );
}

function ItemLink({ item, path, menu }: { item: ToolbarLink; path: string; menu?: boolean }) {
  if (item.disabled) {
    return menu ? (
      <span class="app-menu__item is-disabled" aria-disabled="true" role="menuitem" title={item.disabled}>
        <span class="app-menu__label">{item.label}</span>
        <span class="app-menu__hint">{item.disabled}</span>
      </span>
    ) : (
      <DisabledItem label={item.label} reason={item.disabled} />
    );
  }
  const current = inSection(path, item.href, item.also);
  if (menu) {
    return (
      <Link href={item.href} role="menuitem" class={`app-menu__item${current ? ' is-active' : ''}`} aria-current={current ? 'page' : undefined}>
        <span class="app-menu__label">
          {item.label}
          <Count n={item.count} />
        </span>
        {item.hint && <span class="app-menu__hint">{item.hint}</span>}
      </Link>
    );
  }
  return (
    <Link href={item.href} class={`app-bar__link${current ? ' is-active' : ''}`} aria-current={current ? 'page' : undefined}>
      {item.label}
      <Count n={item.count} />
    </Link>
  );
}

/** A button that opens a list: hovering opens it too, and Escape or a click elsewhere closes it. */
export function Menu({ label, active = false, align = 'left', path, children, buttonClass = '' }: {
  label: ComponentChildren;
  active?: boolean;
  align?: 'left' | 'right';
  path?: string;
  buttonClass?: string;
  children: ComponentChildren;
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const hovered = useRef(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);
  return (
    <div
      class={`app-menu app-menu--${align}${open ? ' is-open' : ''}`}
      ref={box}
      onMouseEnter={() => {
        hovered.current = !open;
        setOpen(true);
      }}
      onMouseLeave={() => {
        hovered.current = false;
        setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
      }}
    >
      <button
        type="button"
        class={`app-bar__link app-bar__button app-menu__button${active ? ' is-active' : ''} ${buttonClass}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => {
          if (hovered.current) hovered.current = false;
          else setOpen(!open);
        }}
      >
        {label} <span class="app-menu__caret" aria-hidden="true">▾</span>
      </button>
      {open && (
        <div class="app-menu__list" role="menu" onClick={() => setOpen(false)}>
          {children}
        </div>
      )}
    </div>
  );
}

/** One entry in a Menu that runs something rather than going somewhere. */
export function MenuAction({ label, hint, onClick }: { label: string; hint?: string; onClick: () => void }) {
  return (
    <button type="button" role="menuitem" class="app-menu__item app-menu__action" onClick={onClick}>
      <span class="app-menu__label">{label}</span>
      {hint && <span class="app-menu__hint">{hint}</span>}
    </button>
  );
}

export function MenuLink({ href, label, hint }: { href: string; label: string; hint?: string }) {
  return (
    <Link href={href} role="menuitem" class="app-menu__item">
      <span class="app-menu__label">{label}</span>
      {hint && <span class="app-menu__hint">{hint}</span>}
    </Link>
  );
}

export function Toolbar({ brand, items, path, end, label = 'Main' }: {
  brand: ComponentChildren;
  items: ToolbarItem[];
  path: string;
  end?: ComponentChildren;
  label?: string;
}) {
  return (
    <header class="app-bar">
      {brand}
      <nav aria-label={label} class="app-bar__nav">
        {items.map((item) =>
          'menu' in item ? (
            <Menu key={item.label} label={item.label} path={path}
                  active={item.menu.some((m) => !m.disabled && inSection(path, m.href, m.also))}>
              {item.menu.map((m) => <ItemLink key={m.href} item={m} path={path} menu />)}
            </Menu>
          ) : (
            <ItemLink key={item.href} item={item} path={path} />
          ),
        )}
      </nav>
      {end && <div class="app-bar__end">{end}</div>}
    </header>
  );
}
