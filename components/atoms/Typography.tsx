import type { ElementType, ReactNode } from "react";

const display = {
  xl: "text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.1]",
  lg: "text-3xl sm:text-4xl leading-tight",
  md: "text-2xl leading-snug",
  sm: "text-xl leading-snug",
};

/** Serif title. `size` sets the look; `as` sets the HTML element (h1–h4) for a correct outline. */
export function Title({ size = "lg", as: Tag = "h2", id, children, className = "" }: { size?: keyof typeof display; as?: ElementType; id?: string; children: ReactNode; className?: string }) {
  return <Tag id={id} className={`font-display text-ink ${display[size]} ${className}`}>{children}</Tag>;
}

const text = {
  body: "text-base leading-7 text-ink",
  intro: "text-lg leading-8 text-ink-muted",
  caption: "text-sm italic leading-6 text-ink-muted font-display",
  label: "text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-gold-deep",
  meta: "text-sm text-ink-muted",
};

/** Running text: body, intro, caption (museum-label italic), label (small caps line) and meta. */
export function Copy({ variant = "body", as: Tag = "p", children, className = "" }: { variant?: keyof typeof text; as?: ElementType; children: ReactNode; className?: string }) {
  return <Tag className={`${text[variant]} ${className}`}>{children}</Tag>;
}
