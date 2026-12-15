"use client";
import { useState } from "react";
import type { Exhibit } from "@/lib/exhibits";
import { Button } from "../atoms/Button";
import { Icon } from "../atoms/Icon";
import { Copy } from "../atoms/Typography";
import { HeritageCard } from "../molecules/HeritageCard";
import { SearchForm, type Query } from "../molecules/SearchForm";

/**
 * The catalogue: Search Form, a Grid/List view switch, and the results.
 * Grid view: 1 column on phones, 2 from 640px, 3 from 1024px.
 * List view: compact rows (good on small screens with many results).
 */
export function HeritageGrid({ exhibits, withSearch = true }: { exhibits: Exhibit[]; withSearch?: boolean }) {
  const [query, setQuery] = useState<Query>({ text: "", category: "" });
  const [view, setView] = useState<"grid" | "list">("grid");

  const t = query.text.trim().toLowerCase();
  const results = exhibits.filter(
    (e) => (!query.category || e.category === query.category) && (!t || `${e.name} ${e.location}`.toLowerCase().includes(t)),
  );

  return (
    <div className="flex flex-col gap-5">
      {withSearch && <SearchForm onSearch={setQuery} />}

      <div className="flex items-center justify-between gap-3 border-b-2 border-navy pb-2">
        <Copy variant="meta" as="p">
          <span role="status">{results.length} of {exhibits.length} exhibits</span>
        </Copy>
        <div role="group" aria-label="Layout" className="flex">
          {(["grid", "list"] as const).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}
              className={`inline-flex min-h-[44px] items-center gap-1.5 px-3 text-xs uppercase tracking-widest focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold ${
                view === v ? "bg-navy text-white" : "text-ink-muted hover:text-navy"}`}>
              <Icon name={v} size={16} /> {v}
            </button>
          ))}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="border border-dashed border-rule p-10 text-center">
          <Copy variant="intro">No exhibits match “{query.text}”.</Copy>
          <Button variant="line" className="mt-4" onClick={() => setQuery({ text: "", category: "" })}>Show all</Button>
        </div>
      ) : view === "grid" ? (
        <ol className="grid gap-px bg-rule sm:grid-cols-2 lg:grid-cols-3" aria-label="Exhibits">
          {results.map((e, i) => <li key={e.slug} className="bg-white"><HeritageCard exhibit={e} eager={i === 0} /></li>)}
        </ol>
      ) : (
        <ol aria-label="Exhibits">
          {results.map((e) => <li key={e.slug}><HeritageCard exhibit={e} layout="row" /></li>)}
        </ol>
      )}
    </div>
  );
}
