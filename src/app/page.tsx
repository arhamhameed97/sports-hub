import Link from "next/link";
import Image from "next/image";
import { ProductCard } from "@/components/ProductCard";
import { getProducts } from "@/lib/products";
import { sports } from "@/lib/sports";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await getProducts();
  const featured = products.slice(0, 4);

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink/10">
        <div className="grain absolute inset-0 pointer-events-none" />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-center">
            <div className="max-w-xl animate-fade-up opacity-0 [animation-delay:80ms]">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                Multi-sport equipment
              </p>
              <h1 className="mt-6 font-display text-display-xl text-balance text-ink">
                Gear chosen for motion, not packaging.
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-ink-muted">
                From shuttlecourts to asphalt — rackets, boots, balls, and recovery
                tools in one calm shop. Filter by sport, compare specs, check out when
                you are ready.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center rounded-md bg-court px-8 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-court-light"
                >
                  Shop all sports
                </Link>
                <Link
                  href="/shop?sport=badminton"
                  className="inline-flex items-center justify-center border border-ink/20 bg-transparent px-8 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  Badminton
                </Link>
              </div>
            </div>
            <div className="relative animate-fade-up opacity-0 [animation-delay:200ms] lg:min-h-[420px]">
              <div className="absolute -right-8 -top-8 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />
              <div className="absolute -bottom-12 -left-4 h-48 w-48 rounded-full bg-court/20 blur-3xl" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-ink/10">
                <Image
                  src="https://images.unsplash.com/photo-1517649763962-0c62306601b7?w=900&q=80"
                  alt=""
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width:1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                <p className="absolute bottom-6 left-6 right-6 font-display text-2xl text-paper sm:text-3xl">
                  Court to street.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-display text-display-lg text-ink">Shop by sport</h2>
        <p className="mt-3 max-w-2xl text-ink-muted">
          Pick a lane — inventory is tagged so filters stay relevant to how you play.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sports.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/shop?sport=${s.slug}`}
                className="group flex flex-col rounded-xl border border-ink/10 bg-paper p-6 transition-all hover:border-accent/30 hover:shadow-md"
              >
                <span className="font-display text-2xl font-semibold text-ink group-hover:text-accent">
                  {s.label}
                </span>
                <span className="mt-2 text-sm text-ink-muted">{s.hint}</span>
                <span className="mt-4 text-xs font-semibold uppercase tracking-wider text-court">
                  Browse →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-ink/10 bg-paper-warm/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-display-lg text-ink">Featured</h2>
              <p className="mt-2 text-ink-muted">Rotating picks from the catalogue.</p>
            </div>
            <Link
              href="/shop"
              className="text-sm font-semibold text-accent hover:text-accent-hover"
            >
              View all products →
            </Link>
          </div>
          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} priority={i < 2} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
