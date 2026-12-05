/**
 * Asking before something that can't easily be undone: removing an app, restoring a backup,
 * changing the domain. It says plainly what will happen, then asks the person to type the name.
 */

import type { ComponentChildren } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { Button } from './primitives';

export function ConfirmDangerous({ title, children, confirmText, action, busy = false, error, onConfirm, onCancel }: {
  title: string;
  /** What will happen, in plain words. */
  children: ComponentChildren;
  /** What the person types to confirm, such as the app's or account's name. */
  confirmText: string;
  /** The button's words, such as "Remove Ledger". */
  action: string;
  busy?: boolean;
  error?: string | null;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const [typed, setTyped] = useState('');
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = box.current;
    if (dialog && typeof dialog.showModal === 'function' && !dialog.open) dialog.showModal();
    return () => dialog?.close?.();
  }, []);
  const matches = typed.trim().toLowerCase() === confirmText.trim().toLowerCase();
  return (
    <dialog class="confirm" ref={box} aria-labelledby="confirm-title" onCancel={(e) => { e.preventDefault(); onCancel(); }}>
      <form method="dialog" class="confirm__body" onSubmit={(e) => { e.preventDefault(); if (matches) onConfirm(); }}>
        <h2 id="confirm-title">{title}</h2>
        <div class="confirm__what">{children}</div>
        <label class="field" for="confirm-typed">
          <span>Type <strong>{confirmText}</strong> to confirm</span>
          <input id="confirm-typed" value={typed} autoComplete="off" onInput={(e) => setTyped(e.currentTarget.value)} />
        </label>
        {error && <p class="field__error" role="alert">{error}</p>}
        <div class="actions">
          <Button type="submit" variant="danger" disabled={!matches} busy={busy}>{action}</Button>
          <Button onClick={onCancel}>Cancel</Button>
        </div>
      </form>
    </dialog>
  );
}
