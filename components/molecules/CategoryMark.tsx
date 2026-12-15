import type { Category } from "@/lib/exhibits";
import { Icon, type IconName } from "../atoms/Icon";

const marks: Record<Category, { icon: IconName; cls: string }> = {
  Natural: { icon: "leaf", cls: "text-natural" },
  Historical: { icon: "pillar", cls: "text-historical" },
  Religious: { icon: "cross", cls: "text-religious" },
};

/** Category written as a small-caps label with its icon. */
export function CategoryMark({ category }: { category: Category }) {
  const m = marks[category];
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] ${m.cls}`}>
      <Icon name={m.icon} size={15} />
      {category}
    </span>
  );
}
