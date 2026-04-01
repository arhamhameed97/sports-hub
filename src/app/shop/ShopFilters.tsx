"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useTransition } from "react";
import type { SportMeta } from "@/lib/sports";

type Props = {
  searchParams: Record<string, string | undefined>;
  brands: string[];
  sports: readonly SportMeta[];
};

export function ShopFilters({ searchParams, brands, sports }: Props) {
  const router = useRouter();
  const sp = useSearchParams();
  const [pending, startTransition] = useTransition();

  const setParam = useCallback(
    (key: string, value: string | null) => {
      const next = new URLSearchParams(sp.toString());
      if (value === null || value === "") next.delete(key);
      else next.set(key, value);
      startTransition(() => {
        router.push(`/shop?${next.toString()}`, { scroll: false });
      });
    },
    [router, sp]
  );

  const q = searchParams.q ?? "";

  return (
    <div className="mt-10 flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="shop-search" className="sr-only">
            Search products
          </label>
          <input
            id="shop-search"
            type="search"
            placeholder="Search rackets, brands, tags…"
            defaultValue={q}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                setParam("q", (e.target as HTMLInputElement).value || null);
              }
            }}
            className="w-full rounded-lg border border-ink/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-soft focus:border-court focus:outline-none focus:ring-1 focus:ring-court"
          />
        </div>
        <button
          type="button"
          onClick={() => {
            const el = document.getElementById("shop-search") as HTMLInputElement;
            setParam("q", el?.value || null);
          }}
          className="rounded-lg bg-ink px-6 py-3 text-sm font-semibold text-paper hover:bg-ink-muted"
        >
          Search
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
          Sport
        </span>
        <select
          aria-label="Filter by sport"
          value={searchParams.sport ?? ""}
          onChange={(e) => setParam("sport", e.target.value || null)}
          className="rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm text-ink"
        >
          <option value="">All sports</option>
          {sports.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.label}
            </option>
          ))}
        </select>

        <span className="ml-2 text-xs font-semibold uppercase tracking-wider text-ink-soft">
          Brand
        </span>
        <select
          aria-label="Filter by brand"
          value={searchParams.brand ?? ""}
          onChange={(e) => setParam("brand", e.target.value || null)}
          className="rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm text-ink"
        >
          <option value="">All brands</option>
          {brands.map((b) => (
            <option key={b} value={b.toLowerCase().replace(/\s/g, "-")}>
              {b}
            </option>
          ))}
        </select>

        <label className="ml-2 flex cursor-pointer items-center gap-2 text-sm text-ink-muted">
          <input
            type="checkbox"
            checked={searchParams.stock === "in"}
            onChange={(e) =>
              setParam("stock", e.target.checked ? "in" : null)
            }
            className="rounded border-ink/30 text-court focus:ring-court"
          />
          In stock only
        </label>

        <span className="ml-auto text-xs font-semibold uppercase tracking-wider text-ink-soft">
          Sort
        </span>
        <select
          aria-label="Sort products"
          value={searchParams.sort ?? "featured"}
          onChange={(e) =>
            setParam("sort", e.target.value === "featured" ? null : e.target.value)
          }
          className="rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm text-ink"
        >
          <option value="featured">Featured</option>
          <option value="new">Newest</option>
          <option value="price-asc">Price ↑</option>
          <option value="price-desc">Price ↓</option>
        </select>
      </div>
      {pending && (
        <p className="text-xs text-ink-soft" aria-live="polite">
          Updating…
        </p>
      )}
    </div>
  );
}
