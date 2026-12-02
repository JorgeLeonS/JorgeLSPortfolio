import type { ReactNode } from "react";

/** An item-stats panel: label ........ value. A real <dl>, so it reads as key/value pairs to assistive tech and crawlers. */
export function StatSheet({
  rows,
  className = "",
}: {
  rows: [string, ReactNode][];
  className?: string;
}) {
  return (
    <dl className={`grid gap-y-2.5 text-sm ${className}`}>
      {rows.map(([label, value]) => (
        <div
          key={label}
          className="grid grid-cols-1 gap-y-0.5 sm:grid-cols-[max-content_minmax(2ch,1fr)_auto] sm:items-baseline sm:gap-x-[1ch]"
        >
          <dt className="text-dim">{label}</dt>
          <span
            aria-hidden
            className="hidden -translate-y-[0.3em] border-b border-dotted border-dim/60 sm:block"
          />
          <dd className="text-text sm:text-right">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
