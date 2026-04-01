"use client";

import Link from "next/link";
import type { Product } from "@/lib/types";
import { useCart } from "@/store/cart";

type Props = { product: Product };

export function AddToCart({ product }: Props) {
  const add = useCart((s) => s.add);
  const setDrawer = useCart((s) => s.setDrawerOpen);

  return (
    <div className="mt-10 flex flex-wrap gap-4">
      <button
        type="button"
        disabled={!product.inStock}
        onClick={() => {
          add(product.id, 1);
          setDrawer(true);
        }}
        className="min-h-[52px] min-w-[200px] rounded-md bg-accent px-8 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-40"
      >
        {product.inStock ? "Add to cart" : "Unavailable"}
      </button>
      <Link
        href="/shop"
        className="inline-flex items-center self-center text-sm font-semibold text-ink-muted hover:text-ink"
      >
        ← Back to shop
      </Link>
    </div>
  );
}
