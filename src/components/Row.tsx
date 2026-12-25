import type { ReactNode } from 'react';

// A labelled row: section name on the left, content on the right, like a printed CV.
export function Row({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section id={id} className="row">
      <h2 className="row__label">{label}</h2>
      <div className="row__body">{children}</div>
    </section>
  );
}
