import type { MenuItem as MenuItemType } from "@/types";
import MenuItem from "./MenuItem";
import { getCategorySlug } from "@/lib/utils";

interface MenuCategoryProps {
  category: string;
  items: MenuItemType[];
}

export default function MenuCategory({ category, items }: MenuCategoryProps) {
  return (
    <section id={getCategorySlug(category)} className="py-8">
      <div className="mb-6 border-b border-border pb-2">
        <h2 className="font-display text-2xl font-bold text-text">
          {category}
        </h2>
        <p className="mt-1 text-sm text-text-muted">
          {items.length} {items.length === 1 ? "item" : "items"}
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}