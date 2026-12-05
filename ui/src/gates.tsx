/**
 * Who can change settings (design §3.5). One rule in every app and the hub: only people who may
 * change critical settings can use the settings screens. Everyone else sees Settings, greyed
 * out, with who to ask. The server checks the same rule on every call; this is only the face of it.
 *
 * Inside a settings screen a field can be locked two ways, shown differently:
 *   - owner: a padlock and "Only owners can change this"
 *   - hub:   StudioHub's mark and "Change in StudioHub", linking there
 */

import type { ComponentChildren } from 'preact';
import { DisabledItem } from './toolbar';
import { Link } from './link';

/** The sentence people see when they can't change settings. */
export function settingsReason(owner?: string | null): string {
  return owner ? `Only owners can change settings. Ask ${owner}.` : 'Only owners can change settings. Ask your account owner.';
}

/** A settings toolbar item: a link for people who may change settings, greyed out for others. */
export function settingsItem(href: string, allowed: boolean, owner?: string | null, label = 'Settings') {
  return allowed ? { href, label } : { href, label, disabled: settingsReason(owner) };
}

/**
 * Wraps a settings screen. People who may change settings see it; anyone else who reaches the
 * address (an old bookmark) is told who can, instead of seeing the screen.
 */
export function SettingsGate({ allowed, owner, children }: { allowed: boolean; owner?: string | null; children: ComponentChildren }) {
  if (allowed) return <>{children}</>;
  return (
    <div class="gate" role="status">
      <span class="gate__icon" aria-hidden="true">🔒</span>
      <div>
        <h2>Settings</h2>
        <p class="muted">{settingsReason(owner)}</p>
      </div>
    </div>
  );
}

/** A greyed-out Settings entry for a toolbar or menu, with the reason on hover and focus. */
export function DisabledSettings({ owner, label = 'Settings' }: { owner?: string | null; label?: string }) {
  return <DisabledItem label={label} reason={settingsReason(owner)} />;
}

export type Lock = null | 'owner' | { hub: string };

/**
 * One or more fields that may be locked. While locked, everything inside is disabled (a
 * <fieldset disabled>) and the lock says why. `lock={{ hub: '/business' }}` links to the hub's
 * screen for it; `lock="owner"` is for fields only owners may change.
 */
export function LockedField({ lock, children }: { lock: Lock; children: ComponentChildren }) {
  if (!lock) return <>{children}</>;
  return (
    <fieldset class={`locked locked--${lock === 'owner' ? 'owner' : 'hub'}`} disabled>
      {children}
      {lock === 'owner' ? (
        <p class="locked__why"><span aria-hidden="true">🔒</span> Only owners can change this</p>
      ) : (
        <p class="locked__why">
          <span class="locked__hub" aria-hidden="true">◆</span> Set in StudioHub.{' '}
          <Link href={lock.hub}>Change in StudioHub</Link>
        </p>
      )}
    </fieldset>
  );
}
