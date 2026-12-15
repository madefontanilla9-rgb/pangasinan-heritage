/**
 * Design tokens for Pamana Pangasinan, a museum-catalogue look:
 * deep navy like a gallery wall, gold like a frame, parchment for the pages.
 */
export const colors = {
  navy: { DEFAULT: "#1E2A4A", light: "#34477A", wash: "#E7EBF4" }, // walls, header, primary buttons
  gold: { DEFAULT: "#C9A227", deep: "#8A6C12", wash: "#F7EFD2" }, // frames, numbers, accents
  parchment: "#F8F5EE", // page background
  ink: { DEFAULT: "#1B2033", muted: "#5B6685" }, // text
  rule: "#DCD5C3", // thin lines between catalogue entries
  natural: "#2D6A4F", // category colours (text on white, all ≥ 4.5:1)
  historical: "#8C3B1E",
  religious: "#5B3A8C",
} as const;

export const fonts = {
  display: "'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif",
  body: "'Segoe UI', system-ui, -apple-system, Roboto, sans-serif",
} as const;

export const breakpoints = { sm: 640, md: 768, lg: 1024, xl: 1280 } as const;
