/** A box over the page for doing one thing. Escape or × closes it; clicking outside doesn't, so
 * half-typed work isn't lost by accident. Inside it: a `ui-modal__form` (if it saves something)
 * holding `ui-modal__body` and `ui-modal__foot`. */

import type { ComponentChildren } from 'preact';
import { useEffect, useId, useRef } from 'preact/hooks';

export function Modal({ title, intro, onClose, children }: { title: string; intro?: ComponentChildren; onClose: () => void; children: ComponentChildren }) {
  const box = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = box.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => dialog?.close();
  }, []);
  return (
    <dialog class="ui-modal" ref={box} aria-labelledby={id}
            onCancel={(e) => {
              if (e.target !== box.current) return;
              e.preventDefault();
              onClose();
            }}>
      <header class="ui-modal__head">
        <div>
          <h2 id={id}>{title}</h2>
          {intro && <p class="ui-modal__intro">{intro}</p>}
        </div>
        <button type="button" class="ui-modal__close" aria-label="Close" onClick={onClose}>×</button>
      </header>
      {children}
    </dialog>
  );
}

/** The numbered parts of something done a step at a time. */
export function Steps({ label, steps, at, onStep, reached = steps.length - 1 }: {
  label: string; steps: string[]; at: number; onStep: (n: number) => void;
  /** The furthest one that can be opened yet. */
  reached?: number;
}) {
  return (
    <nav class="ui-steps" aria-label={label}>
      {steps.map((name, n) => (
        <button key={n} type="button" class={`ui-step${n === at ? ' is-active' : ''}`} aria-current={n === at ? 'step' : undefined}
                disabled={n > reached} onClick={() => onStep(n)}>
          <span class="ui-step__number" aria-hidden="true">{n + 1}</span> {name}
        </button>
      ))}
    </nav>
  );
}
