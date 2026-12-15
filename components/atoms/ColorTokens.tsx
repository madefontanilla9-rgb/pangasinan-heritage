import { colors } from "@/lib/tokens";

const notes: Record<string, string> = {
  navy: "Header, primary buttons, image backgrounds", "navy.light": "Hover state", "navy.wash": "Selected rows",
  gold: "Frames, catalogue numbers", "gold.deep": "Small gold text (4.6:1 on parchment)", "gold.wash": "Highlights",
  parchment: "Page background", ink: "Main text (14.8:1)", "ink.muted": "Secondary text (5.2:1)", rule: "Divider lines",
  natural: "Natural exhibits", historical: "Historical exhibits", religious: "Religious exhibits",
};

export function tokenRows(): { name: string; hex: string }[] {
  return Object.entries(colors).flatMap(([name, v]): { name: string; hex: string }[] =>
    typeof v === "string"
      ? [{ name, hex: v }]
      : Object.entries(v).map(([k, hex]) => ({ name: k === "DEFAULT" ? name : `${name}.${k}`, hex })),
  );
}

/** The palette as a catalogue table: swatch, token name, hex and purpose. */
export function ColorTokens() {
  return (
    <table className="w-full border-collapse text-left text-sm">
      <caption className="sr-only">Colour tokens</caption>
      <thead>
        <tr className="border-b-2 border-navy text-xs uppercase tracking-widest text-ink-muted">
          <th scope="col" className="py-2 pr-3">Swatch</th>
          <th scope="col" className="py-2 pr-3">Token</th>
          <th scope="col" className="hidden py-2 pr-3 sm:table-cell">Hex</th>
          <th scope="col" className="py-2">Used for</th>
        </tr>
      </thead>
      <tbody>
        {tokenRows().map((t) => (
          <tr key={t.name} className="border-b border-rule">
            <td className="py-2 pr-3"><span className="block h-8 w-12 border border-rule" style={{ background: t.hex }} /></td>
            <td className="py-2 pr-3 font-mono font-semibold">{t.name}</td>
            <td className="hidden py-2 pr-3 font-mono text-ink-muted sm:table-cell">{t.hex}</td>
            <td className="py-2 text-ink-muted">{notes[t.name]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
