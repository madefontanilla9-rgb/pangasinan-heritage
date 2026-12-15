import type { Metadata } from "next";
import { Copy, Title } from "@/components/atoms/Typography";
import { photoCredits } from "@/lib/credits";
import { catalogueNo, exhibits } from "@/lib/exhibits";

export const metadata: Metadata = { title: "Photo credits", description: "Sources and licences of the exhibit photos in the Pamana catalogue." };

export default function CreditsPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <Copy variant="label">Catalogue · Sources</Copy>
      <Title as="h1" size="lg" className="mt-2">Photo credits</Title>
      <Copy variant="intro" className="mt-4 max-w-2xl">
        All exhibit photographs are from Wikimedia Commons and are used under their free licences. Each was cropped to
        the 8:5 plate format.
      </Copy>
      <table className="mt-8 w-full border-t-2 border-navy text-left text-sm">
        <thead>
          <tr className="border-b border-rule text-xs uppercase tracking-widest text-ink-muted">
            <th scope="col" className="py-3 pr-3">No.</th>
            <th scope="col" className="py-3 pr-3">Exhibit</th>
            <th scope="col" className="hidden py-3 pr-3 sm:table-cell">Photographer</th>
            <th scope="col" className="py-3">Licence</th>
          </tr>
        </thead>
        <tbody>
          {photoCredits.map((c) => {
            const ex = exhibits.find((e) => e.image === c.image);
            return (
              <tr key={c.image} className="border-b border-rule align-top">
                <td className="py-3 pr-3 font-display text-gold-deep">{ex ? catalogueNo(ex.slug).replace("No. ", "") : ""}</td>
                <td className="py-3 pr-3 text-ink">
                  {ex?.name ?? c.file}
                  <span className="block text-ink-muted sm:hidden">{c.author}</span>
                </td>
                <td className="hidden py-3 pr-3 text-ink-muted sm:table-cell">{c.author}</td>
                <td className="py-3">
                  <a href={c.source} className="text-navy underline decoration-gold underline-offset-4" rel="noopener">{c.license}</a>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}
