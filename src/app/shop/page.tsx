import Link from "next/link";
import { Suspense } from "react";
import { ProductCard } from "@/components/ProductCard";
import { getProducts } from "@/lib/products";
import {
  filterShopProducts,
  brandOptions,
  type ShopSearchParams,
} from "@/lib/shop-filters";
import { sports } from "@/lib/sports";
import type { SportSlug } from "@/lib/types";
import { ShopFilters } from "./ShopFilters";

export const dynamic = "force-dynamic";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: ShopSearchParams;
}) {
  const allProducts = await getProducts();
  const list = filterShopProducts(allProducts, searchParams);
  const sport = searchParams.sport as SportSlug | undefined;
  const sportLabel = sports.find((s) => s.slug === sport)?.label;
  const brands = brandOptions(allProducts);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">
          Catalogue
        </p>
        <h1 className="mt-3 font-display text-display-lg text-ink">
          {sportLabel ? `${sportLabel} equipment` : "All sports"}
        </h1>
        <p className="mt-4 text-ink-muted">
          {list.length} product{list.length === 1 ? "" : "s"}
          {sportLabel ? ` in ${sportLabel}` : ""}. Filters update the URL so you can
          share or bookmark a view.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="mt-10 h-32 animate-pulse rounded-lg bg-paper-deep" />
        }
      >
        <ShopFilters
          searchParams={searchParams}
          brands={brands}
          sports={sports}
        />
      </Suspense>

      {list.length === 0 ? (
        <div className="mt-16 rounded-xl border border-dashed border-ink/20 bg-paper-warm/80 p-12 text-center">
          <p className="text-ink-muted">No products match these filters.</p>
          <Link
            href="/shop"
            className="mt-4 inline-block text-sm font-semibold text-accent hover:text-accent-hover"
          >
            Clear filters
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p, i) => (
            <ProductCard key={p.id} product={p} priority={i < 4} />
          ))}
        </div>
      )}
    </div>
  );
}
