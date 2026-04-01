import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine, Product } from "@/lib/types";

type CartState = {
  lines: CartLine[];
  promoCode: string | null;
  drawerOpen: boolean;
  add: (productId: string, qty?: number) => void;
  setQty: (productId: string, qty: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
  setPromo: (code: string | null) => void;
  setDrawerOpen: (open: boolean) => void;
};

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      promoCode: null,
      drawerOpen: false,
      add: (productId, qty = 1) => {
        const lines = get().lines;
        const existing = lines.find((l) => l.productId === productId);
        if (existing) {
          set({
            lines: lines.map((l) =>
              l.productId === productId ? { ...l, qty: l.qty + qty } : l
            ),
          });
        } else {
          set({ lines: [...lines, { productId, qty }] });
        }
      },
      setQty: (productId, qty) => {
        if (qty < 1) {
          get().remove(productId);
          return;
        }
        set({
          lines: get().lines.map((l) =>
            l.productId === productId ? { ...l, qty } : l
          ),
        });
      },
      remove: (productId) =>
        set({ lines: get().lines.filter((l) => l.productId !== productId) }),
      clear: () => set({ lines: [], promoCode: null }),
      setPromo: (code) => set({ promoCode: code }),
      setDrawerOpen: (open) => set({ drawerOpen: open }),
    }),
    { name: "fieldline-cart" }
  )
);

export function cartSubtotal(lines: CartLine[], products: Product[]) {
  return lines.reduce((sum, line) => {
    const p = products.find((x) => x.id === line.productId);
    return sum + (p ? p.price * line.qty : 0);
  }, 0);
}

export function cartCount(lines: CartLine[]) {
  return lines.reduce((n, l) => n + l.qty, 0);
}

/** Demo: FIELD10 takes 10% off */
export function applyPromo(subtotal: number, code: string | null) {
  if (!code) return { discount: 0, label: null as string | null };
  const normalized = code.trim().toUpperCase();
  if (normalized === "FIELD10") {
    return { discount: Math.round(subtotal * 0.1 * 100) / 100, label: "FIELD10 (−10%)" };
  }
  return { discount: 0, label: null };
}
