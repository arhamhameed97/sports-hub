import Link from "next/link";
import { NewsletterSignup } from "@/components/NewsletterSignup";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-ink/10 bg-paper-warm">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-semibold text-ink">Fieldline</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">
              Equipment for court sports, pitch, and pavement — chosen for how it
              feels in play, not shelf appeal.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">
              Shop
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/shop" className="text-ink-muted hover:text-accent">
                  All products
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?sport=badminton"
                  className="text-ink-muted hover:text-accent"
                >
                  Badminton
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?sport=tennis"
                  className="text-ink-muted hover:text-accent"
                >
                  Tennis
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?sport=running"
                  className="text-ink-muted hover:text-accent"
                >
                  Running
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">
              Help
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-ink-muted">
              <li>Shipping & returns — demo</li>
              <li>Size guides — coming soon</li>
              <li>
                <a href="mailto:hello@fieldline.example" className="hover:text-accent">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">
              Newsletter
            </h3>
            <p className="mt-4 text-sm text-ink-muted">
              No spam — occasional restocks and buying guides.
            </p>
            <NewsletterSignup />
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-ink/10 pt-8 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Fieldline. Demo storefront.</p>
          <p className="max-w-md">
            Prices and availability are illustrative for this prototype.
          </p>
        </div>
      </div>
    </footer>
  );
}
