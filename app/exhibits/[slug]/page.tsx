import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/atoms/Icon";
import { Image } from "@/components/atoms/Image";
import { Copy, Title } from "@/components/atoms/Typography";
import { CategoryMark } from "@/components/molecules/CategoryMark";
import { catalogueNo, exhibits } from "@/lib/exhibits";

/** SSG: an HTML file is generated for every exhibit at build time. */
export function generateStaticParams() {
  return exhibits.map((e) => ({ slug: e.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const e = exhibits.find((x) => x.slug === params.slug);
  return e ? { title: e.name, description: e.caption } : {};
}

export default function ExhibitPage({ params }: { params: { slug: string } }) {
  const index = exhibits.findIndex((x) => x.slug === params.slug);
  if (index < 0) notFound();
  const e = exhibits[index];
  const prev = exhibits[index - 1];
  const next = exhibits[index + 1];

  return (
    <article className="mx-auto max-w-6xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-ink-muted">
        <Link href="/" className="hover:underline">Catalogue</Link> <span aria-hidden="true">/</span> {catalogueNo(e.slug)}
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Image src={e.image} alt={`Photo of ${e.name}`} eager sizes="(min-width: 1024px) 560px, 100vw" />
          <Copy variant="caption" className="mt-3">Fig. {index + 1}. {e.caption}</Copy>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <Copy variant="label" as="span">Exhibit {catalogueNo(e.slug)}</Copy>
            <CategoryMark category={e.category} />
          </div>
          <Title as="h1" size="lg" className="mt-3">{e.name}</Title>
          <Copy className="mt-4">{e.description}</Copy>

          <dl className="mt-6 grid grid-cols-[120px_1fr] border-t-2 border-navy text-sm">
            {[
              ["Location", `${e.location}, Pangasinan`],
              ["Category", e.category],
              ["Period", e.period],
              ["When to go", e.visiting],
              ["Contact", e.contact],
            ].map(([k, v]) => (
              <div key={k} className="col-span-2 grid grid-cols-subgrid border-b border-rule py-3">
                <dt className="font-semibold uppercase tracking-widest text-ink-muted">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <section aria-labelledby="facts" className="mt-12 bg-navy p-8 text-white">
        <h2 id="facts" className="font-display text-2xl text-gold">Notes for visitors</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {e.facts.map((f) => (
            <li key={f} className="border-l-2 border-gold pl-4">{f}</li>
          ))}
        </ul>
      </section>

      <nav aria-label="Other exhibits" className="mt-10 grid gap-4 sm:grid-cols-2">
        {prev ? (
          <Link href={`/exhibits/${prev.slug}/`} className="flex items-center gap-3 border border-rule bg-white p-4 hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold">
            <Icon name="back" className="text-gold-deep" />
            <span><span className="block text-xs uppercase tracking-widest text-ink-muted">Previous</span>{prev.name}</span>
          </Link>
        ) : <span />}
        {next && (
          <Link href={`/exhibits/${next.slug}/`} className="flex items-center justify-end gap-3 border border-rule bg-white p-4 text-right hover:border-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold">
            <span><span className="block text-xs uppercase tracking-widest text-ink-muted">Next</span>{next.name}</span>
            <Icon name="next" className="text-gold-deep" />
          </Link>
        )}
      </nav>
    </article>
  );
}
