"use client";
import { useState, type FormEvent } from "react";
import { categories, type Category } from "@/lib/exhibits";
import { Button } from "../atoms/Button";
import { Icon } from "../atoms/Icon";

export interface Query {
  text: string;
  category: Category | "";
}

/**
 * Catalogue search: keyword + category dropdown + Search button.
 * Results update when the form is submitted (or the category changes),
 * not on every key press — fewer re-renders on slow phones.
 */
export function SearchForm({ initial = { text: "", category: "" }, onSearch }: { initial?: Query; onSearch: (q: Query) => void }) {
  const [q, setQ] = useState<Query>(initial);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(q);
  };
  return (
    <form role="search" onSubmit={submit} className="grid gap-3 border border-rule bg-white p-4 sm:grid-cols-[1fr_200px_auto]">
      <div>
        <label htmlFor="exhibit-search" className="mb-1 block text-xs font-semibold uppercase tracking-widest text-ink-muted">Keyword</label>
        <div className="relative">
          <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" />
          <input id="exhibit-search" type="search" value={q.text} placeholder="Name or town, e.g. Bolinao"
            onChange={(e) => setQ({ ...q, text: e.target.value })}
            className="min-h-[44px] w-full rounded-sm border border-rule bg-parchment pl-10 pr-3 text-ink placeholder:text-ink-muted focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy" />
        </div>
      </div>
      <div>
        <label htmlFor="exhibit-category" className="mb-1 block text-xs font-semibold uppercase tracking-widest text-ink-muted">Category</label>
        <select id="exhibit-category" value={q.category}
          onChange={(e) => { const next = { ...q, category: e.target.value as Query["category"] }; setQ(next); onSearch(next); }}
          className="min-h-[44px] w-full rounded-sm border border-rule bg-parchment px-3 text-ink focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy">
          <option value="">All categories</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <Button type="submit" className="self-end">Search</Button>
    </form>
  );
}
