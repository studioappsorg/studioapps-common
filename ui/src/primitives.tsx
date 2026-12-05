/** Small building blocks every screen uses. The same names and props as the apps' own ui.tsx. */

import type { ComponentChildren } from 'preact';
import { useEffect, useState } from 'preact/hooks';

const idFor = (label: string) => `field-${label.toLowerCase().replace(/\W+/g, '-')}`;

// ---------------------------------------------------------------------------
// Layout

export function PageHeader({ title, intro, actions }: { title: string; intro?: ComponentChildren; actions?: ComponentChildren }) {
  return (
    <header class="page-header">
      <div>
        <h1>{title}</h1>
        {intro && <p class="muted">{intro}</p>}
      </div>
      {actions && <div class="page-header__actions">{actions}</div>}
    </header>
  );
}

/** What an empty screen says, with the one thing to do next. Every empty screen has one. */
export function EmptyState({ title, children, action }: { title: string; children?: ComponentChildren; action?: ComponentChildren }) {
  return (
    <div class="empty">
      <h2>{title}</h2>
      {children}
      {action && <div class="empty__action">{action}</div>}
    </div>
  );
}

export type Tone = 'info' | 'error' | 'success' | 'warning';

/** A message in the page. Errors say what happened and what to do; `action` holds the button. */
export function Notice({ tone = 'info', children, action }: { tone?: Tone; children: ComponentChildren; action?: ComponentChildren }) {
  return (
    <div class={`notice notice--${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
      <div class="notice__text">{children}</div>
      {action && <div class="notice__action">{action}</div>}
    </div>
  );
}

export function Card({ title, children, class: extra = '' }: { title?: string; children: ComponentChildren; class?: string }) {
  return (
    <section class={`card ${extra}`}>
      {title && <h2 class="card__title">{title}</h2>}
      {children}
    </section>
  );
}

export function Badge({ tone = 'muted', children }: { tone?: 'muted' | 'accent' | 'success' | 'warning' | 'danger'; children: ComponentChildren }) {
  return <span class={`badge badge--${tone}`}>{children}</span>;
}

export type Status = 'ok' | 'warning' | 'down' | 'busy' | 'off';

/** A coloured dot with a word, so a status never depends on colour alone. */
export function StatusDot({ status, label }: { status: Status; label: string }) {
  return (
    <span class={`status status--${status}`}>
      <span class="status__dot" aria-hidden="true" />
      {label}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Forms

interface FieldProps {
  label: string;
  value: string;
  onValue: (value: string) => void;
  hint?: string;
  error?: string | null;
  id?: string;
  type?: 'text' | 'email' | 'password' | 'url' | 'number' | 'tel';
  required?: boolean;
  disabled?: boolean;
  autoComplete?: string;
  placeholder?: string;
}

export function Field({ label, hint, error, value, onValue, id, type = 'text', ...input }: FieldProps) {
  const fieldId = id ?? idFor(label);
  return (
    <label class="field" for={fieldId}>
      <span>{label}</span>
      {/* Preact's typings split <input> props by `type`, so one shared element needs the cast. */}
      <input
        id={fieldId}
        type={type as 'text'}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        onInput={(e) => onValue(e.currentTarget.value)}
        {...input}
      />
      {error && <small class="field__error" id={`${fieldId}-error`}>{error}</small>}
      {hint && <small class="muted">{hint}</small>}
    </label>
  );
}

export function TextArea({ label, hint, value, onValue, id, rows = 3, required, placeholder, disabled }: {
  label: string; value: string; onValue: (value: string) => void;
  hint?: string; id?: string; rows?: number; required?: boolean; placeholder?: string; disabled?: boolean;
}) {
  const fieldId = id ?? idFor(label);
  return (
    <label class="field" for={fieldId}>
      <span>{label}</span>
      <textarea id={fieldId} rows={rows} value={value} required={required} placeholder={placeholder} disabled={disabled}
                onInput={(e) => onValue(e.currentTarget.value)} />
      {hint && <small class="muted">{hint}</small>}
    </label>
  );
}

export function Select({ label, hint, value, onValue, id, options, disabled }: {
  label: string; value: string; onValue: (value: string) => void;
  options: Array<[value: string, label: string]>; hint?: string; id?: string; disabled?: boolean;
}) {
  const fieldId = id ?? idFor(label);
  return (
    <label class="field" for={fieldId}>
      <span>{label}</span>
      <select id={fieldId} value={value} disabled={disabled} onChange={(e) => onValue(e.currentTarget.value)}>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
      {hint && <small class="muted">{hint}</small>}
    </label>
  );
}

export function Checkbox({ label, checked, onChecked, hint, disabled }: {
  label: ComponentChildren; checked: boolean; onChecked: (checked: boolean) => void; hint?: string; disabled?: boolean;
}) {
  return (
    <label class="check">
      <input type="checkbox" checked={checked} disabled={disabled} onChange={(e) => onChecked(e.currentTarget.checked)} />
      <span>
        {label}
        {hint && <small class="muted">{hint}</small>}
      </span>
    </label>
  );
}

interface ButtonProps {
  children: ComponentChildren;
  variant?: 'primary' | 'plain' | 'danger' | 'link';
  busy?: boolean;
  type?: 'button' | 'submit';
  disabled?: boolean;
  title?: string;
  onClick?: () => void;
}

export function Button({ variant = 'plain', busy, children, disabled, type = 'button', title, onClick }: ButtonProps) {
  return (
    <button type={type} class={`btn btn--${variant}`} disabled={disabled || busy} aria-busy={busy} title={title} onClick={onClick}>
      {busy ? 'Working…' : children}
    </button>
  );
}

/** Text with a Copy button, for values people paste somewhere else. */
export function CopyText({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <span class="copy">
      <code>{text}</code>
      <button type="button" class="copy__button" onClick={() => {
        void navigator.clipboard?.writeText(text).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); });
      }}>{copied ? 'Copied' : 'Copy'}</button>
    </span>
  );
}

// ---------------------------------------------------------------------------
// Little helpers

/** A value that only updates once `delay` ms pass without changes (for search boxes). */
export function useDebounced<T>(value: T, delay = 300): T {
  const [settled, setSettled] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return settled;
}

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' });

export function formatDate(iso: string | null | undefined): string {
  return iso ? dateFormat.format(new Date(iso)) : '—';
}

export function count(n: number, singular: string, plural = `${singular}s`): string {
  return `${n.toLocaleString()} ${n === 1 ? singular : plural}`;
}
