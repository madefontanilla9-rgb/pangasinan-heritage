"use client";
import { useState } from "react";
import { SearchForm, type Query } from "@/components/molecules/SearchForm";

/** Shows the Search Form alone with the last query it sent to its parent. */
export function SearchFormDemo() {
  const [last, setLast] = useState<Query | null>(null);
  return (
    <div>
      <SearchForm initial={{ text: "Bolinao", category: "Natural" }} onSearch={setLast} />
      <p className="mt-3 font-mono text-sm text-ink-muted">onSearch → {last ? JSON.stringify(last) : "(press Search)"}</p>
    </div>
  );
}
