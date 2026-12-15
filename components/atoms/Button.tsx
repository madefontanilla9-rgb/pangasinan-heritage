import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "gold" | "line";

const base =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm px-5 text-sm font-semibold uppercase tracking-wider " +
  "transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold " +
  "disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  solid: "bg-navy text-white hover:bg-navy-light",
  gold: "bg-gold text-navy hover:bg-gold-deep hover:text-white",
  line: "border border-navy text-navy hover:bg-navy hover:text-white",
};

/** Square-cornered catalogue button. Renders a Next.js Link when `href` is given. */
export function Button({
  variant = "solid",
  icon,
  href,
  children,
  className = "",
  ...rest
}: { variant?: Variant; icon?: ReactNode; href?: string; children: ReactNode } & Omit<ComponentProps<"button">, "children">) {
  const cls = `${base} ${variants[variant]} ${className}`;
  return href ? (
    <Link href={href} className={cls}>
      {children}
      {icon}
    </Link>
  ) : (
    <button className={cls} {...rest}>
      {children}
      {icon}
    </button>
  );
}
