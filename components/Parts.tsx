import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

export function Accordion({
  title,
  children,
  open = false,
}: {
  title: string;
  children: ReactNode;
  open?: boolean;
}) {
  return (
    <details open={open} className="group border-b border-espresso/80">
      <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-3 font-serif text-lg">
        {title}
        <ChevronDown size={20} strokeWidth={1.5} aria-hidden="true" className="chev shrink-0 transition-transform" />
      </summary>
      <div className="pb-5 pr-8 text-base leading-relaxed">{children}</div>
    </details>
  );
}

export function Facts({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="border-t border-line-soft">
      {rows.map(([k, v]) => (
        <div
          key={k}
          className="grid grid-cols-[minmax(0,9rem)_1fr] gap-4 border-b border-line-soft py-3 sm:grid-cols-[11rem_1fr]"
        >
          <dt className="text-ash">{k}</dt>
          <dd className="tnum">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** An honest placeholder instead of a photo: shows which shot is needed. */
export function PhotoSlot({ caption, className = "" }: { caption: string; className?: string }) {
  return (
    <figure className={className}>
      <div
        className="flex aspect-[4/3] items-end bg-card p-4"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, transparent 0 11px, var(--color-line-soft) 11px 12px)",
        }}
        role="img"
        aria-label={`Photo placeholder: ${caption}`}
      />
      <figcaption className="mt-2 text-sm text-ash">Photo to come: {caption}</figcaption>
    </figure>
  );
}
