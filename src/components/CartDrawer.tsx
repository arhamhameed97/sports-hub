"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  useCart,
  cartSubtotal,
  cartCount,
  applyPromo,
} from "@/store/cart";
import type { Product } from "@/lib/types";

export function CartDrawer() {
  const open = useCart((s) => s.drawerOpen);
  const setOpen = useCart((s) => s.setDrawerOpen);
  const lines = useCart((s) => s.lines);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const promoCode = useCart((s) => s.promoCode);
  const setPromo = useCart((s) => s.setPromo);

  const [catalog, setCatalog] = useState<Product[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) return;
        const data = (await res.json()) as Product[];
        if (!cancelled) setCatalog(data);
      } catch {
        /* ignore */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, setOpen]);

  const products = catalog ?? [];
  const subtotal = cartSubtotal(lines, products);
  const { discount, label: promoLabel } = applyPromo(subtotal, promoCode);
  const shipping = subtotal > 120 || subtotal === 0 ? 0 : 9.99;
  const total = Math.max(0, subtotal - discount + shipping);

  return (
    <>
      <div
        className={`fixed inset-0 z-[60] bg-ink/40 transition-opacity duration-400 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      />
      <aside
        className={`fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col bg-paper shadow-2xl transition-transform duration-400 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
          <h2 className="font-display text-2xl font-semibold text-ink">Cart</h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-md p-2 text-ink-muted hover:bg-paper-warm hover:text-ink"
            aria-label="Close cart"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <p className="text-ink-muted">Your cart is empty.</p>
              <Link
                href="/shop"
                onClick={() => setOpen(false)}
                className="mt-6 text-sm font-semibold text-accent hover:text-accent-hover"
              >
                Browse shop →
              </Link>
            </div>
          ) : catalog === null ? (
            <p className="text-sm text-ink-muted">Loading cart…</p>
          ) : (
            <ul className="space-y-6">
              {lines.map((line) => {
                const p = products.find((x) => x.id === line.productId);
                if (!p) return null;
                return (
                  <li key={line.productId} className="flex gap-4">
                    <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-md bg-paper-deep">
                      <Image
                        src={p.image}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="80px"
                        unoptimized
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/product/${p.slug}`}
                        onClick={() => setOpen(false)}
                        className="font-medium text-ink hover:text-accent"
                      >
                        {p.name}
                      </Link>
                      <p className="text-xs text-ink-soft">{p.brand}</p>
                      <p className="mt-1 text-sm font-semibold">
                        ${p.price.toFixed(2)}
                      </p>
                      <div className="mt-3 flex items-center gap-2">
                        <label className="sr-only" htmlFor={`qty-${p.id}`}>
                          Quantity for {p.name}
                        </label>
                        <input
                          id={`qty-${p.id}`}
                          type="number"
                          min={1}
                          value={line.qty}
                          onChange={(e) =>
                            setQty(p.id, parseInt(e.target.value, 10) || 1)
                          }
                          className="w-16 rounded border border-ink/15 bg-paper px-2 py-1 text-sm"
                        />
                        <button
                          type="button"
                          onClick={() => remove(p.id)}
                          className="text-xs font-medium text-ink-soft hover:text-accent"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {lines.length > 0 && catalog !== null && (
          <div className="border-t border-ink/10 bg-paper-warm/80 p-5">
            <div className="mb-4 flex gap-2">
              <label htmlFor="promo" className="sr-only">
                Promo code
              </label>
              <input
                id="promo"
                type="text"
                placeholder="Promo code"
                defaultValue={promoCode ?? ""}
                onBlur={(e) => setPromo(e.target.value || null)}
                className="min-w-0 flex-1 rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm"
              />
              <button
                type="button"
                className="rounded-md bg-ink px-4 py-2 text-sm font-medium text-paper hover:bg-ink-muted"
                onClick={() => {
                  const el = document.getElementById("promo") as HTMLInputElement;
                  setPromo(el?.value || null);
                }}
              >
                Apply
              </button>
            </div>
            {promoLabel && (
              <p className="mb-2 text-xs font-medium text-court">{promoLabel}</p>
            )}
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between text-ink-muted">
                <dt>Subtotal</dt>
                <dd>${subtotal.toFixed(2)}</dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-court">
                  <dt>Discount</dt>
                  <dd>−${discount.toFixed(2)}</dd>
                </div>
              )}
              <div className="flex justify-between text-ink-muted">
                <dt>Shipping</dt>
                <dd>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</dd>
              </div>
              <div className="flex justify-between border-t border-ink/10 pt-3 font-display text-lg font-semibold text-ink">
                <dt>Total</dt>
                <dd>${total.toFixed(2)}</dd>
              </div>
            </dl>
            <p className="mt-2 text-xs text-ink-soft">
              Free shipping over $120. Try code FIELD10.
            </p>
            <button
              type="button"
              className="mt-6 w-full rounded-md bg-accent py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-accent-hover"
              onClick={() => alert("Checkout is a demo — connect Stripe in production.")}
            >
              Checkout
            </button>
            <Link
              href="/shop"
              onClick={() => setOpen(false)}
              className="mt-3 block text-center text-sm font-medium text-ink-muted hover:text-ink"
            >
              Continue shopping
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
