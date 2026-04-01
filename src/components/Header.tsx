"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart, cartCount } from "@/store/cart";
import { sports } from "@/lib/sports";

const nav = [
  { href: "/shop", label: "Shop all" },
  { href: "/shop?sort=new", label: "New" },
];

export function Header() {
  const pathname = usePathname();
  const lines = useCart((s) => s.lines);
  const setDrawerOpen = useCart((s) => s.setDrawerOpen);
  const count = cartCount(lines);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-baseline gap-2 transition-opacity hover:opacity-80"
        >
          <span className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Fieldline
          </span>
          <span className="hidden text-xs font-medium uppercase tracking-[0.2em] text-ink-soft sm:inline">
            Supply
          </span>
        </Link>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Primary"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                pathname === item.href.split("?")[0]
                  ? "text-accent"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="relative group">
            <button
              type="button"
              className="flex items-center gap-1 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
              aria-expanded="false"
              aria-haspopup="true"
            >
              Sports
              <span className="text-[10px] opacity-60" aria-hidden>
                ▾
              </span>
            </button>
            <div className="invisible absolute left-1/2 top-full z-50 mt-2 w-64 -translate-x-1/2 rounded-lg border border-ink/10 bg-paper p-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100">
              <p className="px-3 py-2 text-xs uppercase tracking-wider text-ink-soft">
                Browse by sport
              </p>
              <ul className="max-h-[min(60vh,320px)] overflow-y-auto">
                {sports.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/shop?sport=${s.slug}`}
                      className="block rounded-md px-3 py-2.5 text-sm text-ink transition-colors hover:bg-paper-warm"
                    >
                      <span className="font-medium">{s.label}</span>
                      <span className="mt-0.5 block text-xs text-ink-soft">
                        {s.hint}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/shop"
            className="md:hidden text-sm font-medium text-ink-muted hover:text-ink"
          >
            Shop
          </Link>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="relative flex h-11 min-w-[2.75rem] items-center justify-center rounded-full border border-ink/15 bg-paper-warm px-4 text-sm font-semibold text-ink transition-colors hover:border-accent/40 hover:bg-paper"
            aria-label={`Cart${count ? `, ${count} items` : ", empty"}`}
          >
            Cart
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-court px-1.5 text-[11px] font-bold text-paper">
                {count > 99 ? "99+" : count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
