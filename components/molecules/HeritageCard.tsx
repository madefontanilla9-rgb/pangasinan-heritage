import Link from "next/link";
import { catalogueNo, type Exhibit } from "@/lib/exhibits";
import { Image } from "../atoms/Image";
import { Icon } from "../atoms/Icon";
import { Copy, Title } from "../atoms/Typography";
import { CategoryMark } from "./CategoryMark";

/**
 * One catalogue entry. Two layouts:
 *  - "plate": framed picture on top (grid view)
 *  - "row":   small picture beside the text (list view)
 * Used only inside the HeritageGrid.
 */
export function HeritageCard({ exhibit, layout = "plate", eager = false }: { exhibit: Exhibit; layout?: "plate" | "row"; eager?: boolean }) {
  const href = `/exhibits/${exhibit.slug}/`;
  const no = catalogueNo(exhibit.slug);

  if (layout === "row") {
    return (
      <Link href={href} className="group grid grid-cols-[96px_1fr] items-center gap-4 border-b border-rule py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold sm:grid-cols-[64px_140px_1fr_auto]">
        <span className="hidden font-display text-2xl text-gold-deep sm:block">{no.replace("No. ", "")}</span>
        <Image src={exhibit.image} alt="" framed={false} ratio="8/5" eager={eager} sizes="140px" />
        <span className="flex flex-col gap-1">
          <CategoryMark category={exhibit.category} />
          <span className="font-display text-xl text-ink group-hover:underline">{exhibit.name}</span>
          <span className="text-sm text-ink-muted">{exhibit.location}</span>
        </span>
        <Icon name="next" className="hidden text-gold-deep sm:block" />
      </Link>
    );
  }

  return (
    <Link href={href} className="group flex h-full flex-col bg-white p-4 outline-offset-4 transition-shadow hover:shadow-[0_0_0_1px_#C9A227] focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold">
      <Image src={exhibit.image} alt={`Photo of ${exhibit.name}`} eager={eager} />
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <Copy variant="label" as="span">{no}</Copy>
        <CategoryMark category={exhibit.category} />
      </div>
      <Title as="h3" size="sm" className="mt-2 group-hover:underline">{exhibit.name}</Title>
      <Copy variant="caption" className="mt-2 flex-1">{exhibit.caption}</Copy>
      <span className="mt-4 flex items-center gap-1.5 border-t border-rule pt-3 text-sm text-ink-muted">
        <Icon name="location" size={15} /> {exhibit.location}
      </span>
    </Link>
  );
}
