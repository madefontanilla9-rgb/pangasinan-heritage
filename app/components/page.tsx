import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Button } from "@/components/atoms/Button";
import { ColorTokens } from "@/components/atoms/ColorTokens";
import { Icon, type IconName } from "@/components/atoms/Icon";
import { Image } from "@/components/atoms/Image";
import { Copy, Title } from "@/components/atoms/Typography";
import { HeritageCard } from "@/components/molecules/HeritageCard";
import { NavigationItem } from "@/components/molecules/NavigationItem";
import { HeaderNavigation } from "@/components/organisms/HeaderNavigation";
import { HeritageGrid } from "@/components/organisms/HeritageGrid";
import { SearchFormDemo } from "./SearchFormDemo";
import { exhibits } from "@/lib/exhibits";

export const metadata: Metadata = { title: "Component library", description: "The atoms, molecules and organisms of the Pamana catalogue." };

const icons: IconName[] = ["location", "search", "next", "back", "menu", "close", "grid", "list", "leaf", "pillar", "cross", "clock", "info"];

function Entry({ id, n, level, name, note, children }: { id: string; n: string; level: string; name: string; note: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="grid gap-4 border-t border-rule py-10 lg:grid-cols-[220px_1fr]">
      <div>
        <Copy variant="label">{n} · {level}</Copy>
        <Title as="h2" size="md" className="mt-1" ><span id={`${id}-t`}>{name}</span></Title>
        <Copy variant="caption" className="mt-2">{note}</Copy>
      </div>
      <div id={`preview-${id}`} className="border border-rule bg-white p-6">{children}</div>
    </section>
  );
}

export default function ComponentsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Copy variant="label">Atomic design · Brad Frost</Copy>
      <Title as="h1" size="xl" className="mt-2">Component library</Title>
      <Copy variant="intro" className="mt-4 max-w-2xl">Five atoms, three molecules and two organisms. The catalogue and every exhibit page are assembled only from these.</Copy>

      <Entry id="color-tokens" n="A1" level="Atom" name="Color tokens" note="lib/tokens.ts — the only place colours are defined.">
        <ColorTokens />
      </Entry>

      <Entry id="typography" n="A2" level="Atom" name="Typography" note="Title (serif, 4 sizes) and Copy (body, intro, caption, label, meta).">
        <div className="flex flex-col gap-3">
          <Title as="p" size="xl">Title xl · Pamana</Title>
          <Title as="p" size="lg">Title lg · Exhibits</Title>
          <Title as="p" size="md">Title md · Lingayen Gulf Landing Beach</Title>
          <Title as="p" size="sm">Title sm · Enchanted Cave</Title>
          <Copy variant="label">Label · Exhibit No. 02</Copy>
          <Copy variant="intro">Intro · A short paragraph under a page title.</Copy>
          <Copy>Body · Main reading text, 16px with a 28px line height.</Copy>
          <Copy variant="caption">Caption · Fig. 1. A museum-label style caption.</Copy>
          <Copy variant="meta">Meta · 9 of 9 exhibits</Copy>
        </div>
      </Entry>

      <Entry id="button" n="A3" level="Atom" name="Button" note="Solid for the main action, gold for highlights, line for secondary actions.">
        <div className="flex flex-wrap gap-3">
          <Button>Solid</Button>
          <Button variant="gold">Gold</Button>
          <Button variant="line">Line</Button>
          <Button icon={<Icon name="next" />}>With icon</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Entry>

      <Entry id="icon" n="A4" level="Atom" name="Icon" note="Thin 1.6px line icons; decorative unless given a title.">
        <ul className="grid grid-cols-4 gap-3 sm:grid-cols-7">
          {icons.map((n) => (
            <li key={n} className="flex flex-col items-center gap-1 border border-rule py-3 text-navy">
              <Icon name={n} size={24} />
              <span className="font-mono text-[0.65rem] text-ink-muted">{n}</span>
            </li>
          ))}
        </ul>
      </Entry>

      <Entry id="image" n="A5" level="Atom" name="Image" note="Framed or unframed; fixed ratio so nothing shifts while loading.">
        <div className="grid gap-4 sm:grid-cols-3">
          <div><Image src="/images/bolinao-falls.webp" alt="Bolinao Falls, framed 8:5" /><Copy variant="meta" className="mt-2">framed · 8/5</Copy></div>
          <div><Image src="/images/provincial-capitol.webp" alt="Provincial Capitol, 16:9" ratio="16/9" /><Copy variant="meta" className="mt-2">framed · 16/9</Copy></div>
          <div className="max-w-[160px]"><Image src="/images/antong-falls.webp" alt="Antong Falls, square, no frame" ratio="1/1" framed={false} sizes="160px" /><Copy variant="meta" className="mt-2">unframed · 1/1</Copy></div>
        </div>
      </Entry>

      <Entry id="heritage-card" n="M1" level="Molecule" name="Heritage Card" note="One catalogue entry. 'plate' layout for the grid, 'row' layout for the list.">
        <div className="grid gap-6 md:grid-cols-[280px_1fr]">
          <div className="border border-rule"><HeritageCard exhibit={exhibits[1]} /></div>
          <div><HeritageCard exhibit={exhibits[1]} layout="row" /><HeritageCard exhibit={exhibits[3]} layout="row" /></div>
        </div>
      </Entry>

      <Entry id="search-form" n="M2" level="Molecule" name="Search Form" note="Keyword, category dropdown and a Search button.">
        <SearchFormDemo />
      </Entry>

      <Entry id="navigation-item" n="M3" level="Molecule" name="Navigation Item" note="Gold underline marks the current page (aria-current).">
        <div className="flex flex-wrap gap-8 bg-navy px-6">
          <NavigationItem href="/" label="Catalogue" />
          <NavigationItem href="/components/" label="Components (current)" />
        </div>
        <div className="mt-3 flex flex-wrap gap-8 px-6">
          <NavigationItem href="/" label="Light tone" tone="light" />
          <NavigationItem href="/components/" label="Current" tone="light" />
        </div>
      </Entry>

      <Entry id="header-navigation" n="O1" level="Organism" name="Header Navigation" note="Masthead on every page; collapses to a Menu button below 1024px.">
        <HeaderNavigation />
      </Entry>

      <Entry id="heritage-grid" n="O2" level="Organism" name="Heritage Grid" note="Search Form + view switch + cards. The main catalogue on the home page.">
        <HeritageGrid exhibits={exhibits.slice(0, 3)} />
      </Entry>
    </div>
  );
}
