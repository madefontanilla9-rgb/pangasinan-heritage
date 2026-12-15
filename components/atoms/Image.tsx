/* eslint-disable @next/next/no-img-element -- static export serves files as-is */
import { asset, photoSrcSet } from "@/lib/basePath";

/**
 * A framed picture, like a print in a gallery: thin gold border, fixed ratio, lazy loading.
 * `framed={false}` removes the frame for tight spaces such as list rows.
 */
export function Image({ src, alt, ratio = "8/5", framed = true, eager = false, sizes = "(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw", className = "" }: {
  src: string; alt: string; ratio?: "8/5" | "1/1" | "16/9"; framed?: boolean; eager?: boolean; sizes?: string; className?: string;
}) {
  const r = { "8/5": "aspect-[8/5]", "1/1": "aspect-square", "16/9": "aspect-video" }[ratio];
  return (
    <figure className={`${framed ? "border border-gold/60 p-1.5" : ""} bg-navy ${className}`}>
      <img src={asset(src)} srcSet={photoSrcSet(src)} sizes={sizes} alt={alt} width={800} height={500} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async"
        className={`${r} block w-full object-cover`} />
    </figure>
  );
}
