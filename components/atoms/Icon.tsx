/** Thin-line SVG icons drawn on a 24px grid, coloured by the surrounding text. */
const shapes = {
  location: "M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  search: "M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Z M21 21l-5.2-5.2",
  next: "M4 12h16 M14 6l6 6-6 6",
  back: "M20 12H4 M10 6l-6 6 6 6",
  menu: "M3 6h18 M3 12h18 M3 18h18",
  close: "M5 5l14 14 M19 5 5 19",
  grid: "M4 4h7v7H4Z M13 4h7v7h-7Z M4 13h7v7H4Z M13 13h7v7h-7Z",
  list: "M8 6h13 M8 12h13 M8 18h13 M3 6h.01 M3 12h.01 M3 18h.01",
  leaf: "M5 21c0-9 5-15 15-16-1 10-7 15-15 16Z M5 21l8-8",
  pillar: "M3 21h18 M4 9h16 M12 3 3 8h18Z M6 9v12 M10 9v12 M14 9v12 M18 9v12",
  cross: "M12 2v20 M7 7h10",
  clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z M12 6v6l4 2",
  info: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z M12 16v-5 M12 8h.01",
} as const;

export type IconName = keyof typeof shapes;

export function Icon({ name, size = 18, title, className = "" }: { name: IconName; size?: number; title?: string; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"
      className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} focusable="false">
      {title && <title>{title}</title>}
      <path d={shapes[name]} />
    </svg>
  );
}
