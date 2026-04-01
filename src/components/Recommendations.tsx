import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

type Props = {
  current: Product;
  allProducts: Product[];
  title?: string;
};

/** Rule-based “You may also like” — same sport first, then category overlap */
export function Recommendations({
  current,
  allProducts,
  title = "You may also like",
}: Props) {
  const sameSport = allProducts.filter(
    (p) => p.id !== current.id && p.sport === current.sport
  );
  const rest = allProducts.filter(
    (p) =>
      p.id !== current.id &&
      p.sport !== current.sport &&
      p.category === current.category
  );
  const merged = [...sameSport, ...rest].slice(0, 4);

  if (merged.length === 0) return null;

  return (
    <section className="mt-20 border-t border-ink/10 pt-16" aria-labelledby="rec-heading">
      <h2 id="rec-heading" className="font-display text-display-lg text-ink">
        {title}
      </h2>
      <p className="mt-2 max-w-xl text-sm text-ink-muted">
        Picked from the same sport and complementary gear — no account required for
        suggestions in this demo.
      </p>
      <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {merged.map((p, i) => (
          <ProductCard key={p.id} product={p} priority={i < 2} />
        ))}
      </div>
    </section>
  );
}
