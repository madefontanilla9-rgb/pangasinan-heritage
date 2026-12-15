import Link from "next/link";
import { Button } from "@/components/atoms/Button";
import { Icon } from "@/components/atoms/Icon";
import { Copy, Title } from "@/components/atoms/Typography";
import { HeritageGrid } from "@/components/organisms/HeritageGrid";
import { categories, exhibits } from "@/lib/exhibits";

export default function CataloguePage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1.3fr_1fr] lg:py-16">
        <div>
          <Copy variant="label">Catalogue · {exhibits.length} exhibits</Copy>
          <Title as="h1" size="xl" className="mt-3">
            The heritage of Pangasinan, <em className="text-gold-deep">catalogued</em>.
          </Title>
          <Copy variant="intro" className="mt-5 max-w-xl">
            Islands, waterfalls, churches and a Second World War landing beach, each listed like a museum exhibit with its number, period and
            story. Built for quick reading on a phone, even on slow mobile data.
          </Copy>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="#catalogue" icon={<Icon name="next" />}>Browse the catalogue</Button>
            <Button href="/components/" variant="line">Component library</Button>
          </div>
        </div>

        {/* "Index" panel: the catalogue grouped by category */}
        <aside aria-labelledby="index-title" className="border border-rule bg-white p-6">
          <h2 id="index-title" className="font-display text-xl">Index</h2>
          {categories.map((c) => (
            <div key={c} className="mt-4">
              <Copy variant="label" as="h3">{c}</Copy>
              <ul className="mt-1">
                {exhibits.map((e, i) => e.category === c && (
                  <li key={e.slug}>
                    <Link href={`/exhibits/${e.slug}/`} className="flex min-h-[32px] items-baseline gap-3 text-sm hover:text-navy-light hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold">
                      <span className="w-6 font-display text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                      {e.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>
      </section>

      <section id="catalogue" aria-labelledby="catalogue-title" className="mx-auto max-w-6xl scroll-mt-4 px-4">
        <Title id="catalogue-title" size="lg" className="mb-5">Exhibits</Title>
        <HeritageGrid exhibits={exhibits} />
      </section>
    </>
  );
}
