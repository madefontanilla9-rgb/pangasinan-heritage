"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

/** Header link with a gold underline for the current section. */
export function NavigationItem({ href, label, onNavigate, tone = "dark" }: { href: string; label: string; onNavigate?: () => void; tone?: "dark" | "light" }) {
  const path = usePathname().replace(/\/$/, "") || "/";
  const target = href.replace(/\/$/, "") || "/";
  const current = target === "/" ? path === "/" : path.startsWith(target);
  const color = tone === "dark" ? "text-white/85 hover:text-white" : "text-ink hover:text-navy-light";
  return (
    <Link href={href} onClick={onNavigate} aria-current={current ? "page" : undefined}
      className={`relative inline-flex min-h-[44px] items-center px-1 text-sm uppercase tracking-[0.18em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold ${color} ${
        current ? "after:absolute after:inset-x-0 after:bottom-2 after:h-0.5 after:bg-gold" : ""
      }`}>
      {label}
    </Link>
  );
}
