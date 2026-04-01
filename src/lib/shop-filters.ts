import { sports } from "@/lib/sports";
import type { Product } from "@/lib/types";
export type ShopSearchParams = {
  sport?: string;
  q?: string;
  brand?: string;
  stock?: string;
  sort?: string;
};

export function filterShopProducts(
  list: Product[],
  sp: ShopSearchParams
): Product[] {
  let result = [...list];
  const q = sp.q?.toLowerCase().trim();
  if (q) {
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }
  if (sp.sport && sports.some((s) => s.slug === sp.sport)) {
    result = result.filter((p) => p.sport === sp.sport);
  }
  if (sp.brand) {
    const b = sp.brand.toLowerCase();
    result = result.filter(
      (p) => p.brand.toLowerCase().replace(/\s/g, "-") === b
    );
  }
  if (sp.stock === "in") {
    result = result.filter((p) => p.inStock);
  }
  const sort = sp.sort ?? "featured";
  if (sort === "price-asc") result.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") result.sort((a, b) => b.price - a.price);
  if (sort === "new") result.sort((a, b) => b.id.localeCompare(a.id));

  return result;
}

export function brandOptions(products: Product[]): string[] {
  return Array.from(new Set(products.map((p) => p.brand))).sort();
}
