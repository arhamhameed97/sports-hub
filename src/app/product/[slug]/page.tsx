import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FrequentlyBought } from "@/components/FrequentlyBought";
import { Recommendations } from "@/components/Recommendations";
import { AddToCart } from "@/components/AddToCart";
import { ReviewBlock } from "@/components/ReviewBlock";
import {
  getProductBySlug,
  getProducts,
  getFrequentlyBoughtCompanions,
} from "@/lib/products";

export const dynamic = "force-dynamic";

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props) {
  const p = await getProductBySlug(params.slug);
  if (!p) return { title: "Not found" };
  return {
    title: p.name,
    description: p.shortDescription,
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  const allProducts = await getProducts();
  const companions = getFrequentlyBoughtCompanions(product, allProducts);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <nav className="text-sm text-ink-muted" aria-label="Breadcrumb">
        <ol className="flex flex-wrap gap-2">
          <li>
            <Link href="/" className="hover:text-accent">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href="/shop" className="hover:text-accent">
              Shop
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link
              href={`/shop?sport=${product.sport}`}
              className="hover:text-accent"
            >
              {product.sportLabel}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-ink">{product.name}</li>
        </ol>
      </nav>

      <div className="mt-10 grid gap-12 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-paper-deep ring-1 ring-ink/10">
            <Image
              src={product.image}
              alt=""
              fill
              className="object-cover"
              priority
              sizes="(max-width:1024px) 100vw, 50vw"
              unoptimized
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((src) => (
                <div
                  key={src}
                  className="relative aspect-square overflow-hidden rounded-lg bg-paper-deep ring-1 ring-ink/10"
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="120px"
                    unoptimized
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">
            {product.brand} · {product.sportLabel}
          </p>
          <h1 className="mt-3 font-display text-display-lg text-ink">{product.name}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-3xl font-semibold text-ink">
                ${product.price}
              </span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <span className="text-lg text-ink-soft line-through">
                  ${product.compareAtPrice}
                </span>
              )}
            </div>
            <span className="rounded-full bg-paper-warm px-3 py-1 text-xs font-medium text-ink-muted">
              {product.inStock ? "In stock" : "Out of stock"}
            </span>
          </div>
          <p className="mt-2 text-sm text-ink-muted">
            ★ {product.rating} ({product.reviewCount} reviews) · demo data
          </p>

          <p className="mt-8 text-lg leading-relaxed text-ink-muted">
            {product.shortDescription}
          </p>
          <div className="mt-6 space-y-4 text-ink-muted leading-relaxed">
            {product.description.split("\n").map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {product.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-ink/15 px-3 py-1 text-xs font-medium text-ink-muted"
              >
                {t}
              </span>
            ))}
          </div>

          <AddToCart product={product} />

          <details className="mt-12 group border-t border-ink/10 pt-8">
            <summary className="cursor-pointer font-display text-xl font-semibold text-ink list-none [&::-webkit-details-marker]:hidden">
              Specifications
              <span className="ml-2 inline-block text-ink-soft transition group-open:rotate-180">
                ↓
              </span>
            </summary>
            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              {product.specs.map((s) => (
                <div
                  key={s.label}
                  className="flex justify-between gap-4 border-b border-ink/10 py-2 text-sm"
                >
                  <dt className="text-ink-soft">{s.label}</dt>
                  <dd className="font-medium text-ink text-right">{s.value}</dd>
                </div>
              ))}
            </dl>
          </details>
        </div>
      </div>

      <FrequentlyBought product={product} companions={companions} />
      <ReviewBlock product={product} />
      <Recommendations current={product} allProducts={allProducts} />
    </div>
  );
}
