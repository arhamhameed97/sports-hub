"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { useCart } from "@/store/cart";

type Props = { product: Product; companions: Product[] };

/** Co-purchase style bundle — deterministic demo pairing */
export function FrequentlyBought({ product, companions }: Props) {
  const add = useCart((s) => s.add);
  const setDrawer = useCart((s) => s.setDrawerOpen);

  if (companions.length === 0) return null;

  const bundle = [product, ...companions];
  const bundleTotal = bundle.reduce((s, p) => s + p.price, 0);
  const bundleSave = Math.round(bundleTotal * 0.05 * 100) / 100;
  const bundlePrice = bundleTotal - bundleSave;

  return (
    <section className="mt-16 rounded-2xl border border-ink/10 bg-paper-warm/50 p-6 sm:p-8">
      <h2 className="font-display text-2xl font-semibold text-ink">
        Frequently bought together
      </h2>
      <p className="mt-2 text-sm text-ink-muted">
        Bundle saves 5% when you add all three — demo pricing.
      </p>
      <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-center">
        <div className="flex flex-1 flex-wrap items-center justify-center gap-4">
          {bundle.map((p, i) => (
            <div key={p.id} className="flex items-center gap-4">
              {i > 0 && (
                <span className="hidden text-2xl font-light text-ink-soft sm:inline" aria-hidden>
                  +
                </span>
              )}
              <Link
                href={`/product/${p.slug}`}
                className="group flex w-28 flex-col text-center sm:w-32"
              >
                <div className="relative aspect-square overflow-hidden rounded-lg bg-paper-deep">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    className="object-cover transition group-hover:opacity-90"
                    sizes="128px"
                    unoptimized
                  />
                </div>
                <span className="mt-2 line-clamp-2 text-xs font-medium text-ink group-hover:text-accent">
                  {p.name}
                </span>
                <span className="text-xs text-ink-muted">${p.price}</span>
              </Link>
            </div>
          ))}
        </div>
        <div className="shrink-0 lg:border-l lg:border-ink/10 lg:pl-10">
          <p className="text-sm text-ink-muted">Bundle price</p>
          <p className="mt-1 font-display text-3xl font-semibold text-ink">
            ${bundlePrice.toFixed(2)}
          </p>
          <p className="text-xs text-court">You save ${bundleSave.toFixed(2)}</p>
          <button
            type="button"
            className="mt-6 w-full min-w-[200px] rounded-md bg-court py-3 text-sm font-semibold text-paper transition hover:bg-court-light"
            onClick={() => {
              bundle.forEach((p) => add(p.id, 1));
              setDrawer(true);
            }}
          >
            Add all to cart
          </button>
        </div>
      </div>
    </section>
  );
}
