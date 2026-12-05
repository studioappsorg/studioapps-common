/** A link that moves within the app on a plain left click, and is an ordinary link otherwise. */

import type { ComponentChildren } from 'preact';
import { config } from './config';

export interface LinkProps {
  href: string;
  children: ComponentChildren;
  class?: string;
  title?: string;
  'aria-current'?: 'page';
  'aria-label'?: string;
  role?: 'menuitem' | 'link' | 'tab';
  onNavigate?: () => void;
}

export function isPlainClick(event: MouseEvent): boolean {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

export function Link({ href, children, onNavigate, ...rest }: LinkProps) {
  const onClick = (event: MouseEvent) => {
    onNavigate?.();
    if (!config.navigate || !isPlainClick(event)) return;
    event.preventDefault();
    config.navigate(href);
  };
  return (
    <a href={href} onClick={onClick} {...rest}>
      {children}
    </a>
  );
}
