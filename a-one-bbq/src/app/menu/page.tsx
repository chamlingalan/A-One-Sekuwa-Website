import Container from "@/components/ui/Container";
import MenuCategory from "@/components/menu/MenuCategory";
import { getCategoryGroups } from "@/lib/menu-data";

export default function MenuPage() {
  const categories = getCategoryGroups();

  return (
    <Container className="py-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-text">Our Menu</h1>
        <p className="mt-1 text-text-muted">
          Choose from our selection of charcoal-grilled favorites
        </p>
      </div>

      <nav className="mb-8 flex flex-wrap gap-2 border-b border-border pb-4">
        {categories.map(({ category }) => (
          <a
            key={category}
            href={`#${category.toLowerCase().replace(/\s+/g, "-")}`}
            className="rounded-full border border-border px-4 py-1.5 text-xs text-text-muted transition-colors hover:border-accent hover:text-accent"
          >
            {category}
          </a>
        ))}
      </nav>

      {categories.map(({ category, items }) => (
        <MenuCategory key={category} category={category} items={items} />
      ))}
    </Container>
  );
}