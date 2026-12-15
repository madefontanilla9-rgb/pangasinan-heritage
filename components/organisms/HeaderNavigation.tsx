"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "../atoms/Icon";
import { NavigationItem } from "../molecules/NavigationItem";

const nav = [
  { href: "/", label: "Catalogue" },
  { href: "/exhibits/hundred-islands/", label: "Featured" },
  { href: "/components/", label: "Components" },
];

/**
 * Navy masthead. Desktop (≥1024px): centred wordmark with the links on a row below it.
 * Phones and tablets: wordmark on the left and a Menu button that opens the links.
 */
export function HeaderNavigation() {
  const [open, setOpen] = useState(false);
  return (
    <header className="bg-navy text-white">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-gold focus:px-3 focus:py-2 focus:text-navy">Skip to content</a>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 lg:flex-col lg:gap-1 lg:pb-0 lg:pt-6">
        <Link href="/" className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold lg:text-center">
          <span className="block text-[0.65rem] uppercase tracking-[0.35em] text-gold">Pangasinan heritage</span>
          <span className="block font-display text-2xl tracking-wide lg:text-3xl">Pamana</span>
        </Link>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-menu"
          className="inline-flex min-h-[44px] items-center gap-2 border border-gold/60 px-3 text-xs uppercase tracking-widest text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold lg:hidden">
          <Icon name={open ? "close" : "menu"} /> {open ? "Close" : "Menu"}
        </button>
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex gap-8 border-t border-white/15 px-10">
            {nav.map((n) => <li key={n.href}><NavigationItem {...n} /></li>)}
          </ul>
        </nav>
      </div>
      {open && (
        <nav id="site-menu" aria-label="Primary" className="border-t border-white/15 lg:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-4 py-2">
            {nav.map((n) => <li key={n.href}><NavigationItem {...n} onNavigate={() => setOpen(false)} /></li>)}
          </ul>
        </nav>
      )}
      <div aria-hidden="true" className="h-1 bg-gold" />
    </header>
  );
}
