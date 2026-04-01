import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";

type Props = { product: Product; priority?: boolean };

export function ProductCard({ product, priority }: Props) {
  return (
    <article className="group relative flex flex-col">
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-[3/4] overflow-hidden rounded-lg bg-paper-deep ring-1 ring-ink/5 transition-shadow duration-400 group-hover:shadow-lg group-hover:ring-ink/10"
      >
        <Image
          src={product.image}
          alt=""
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw"
          priority={priority}
          unoptimized
        />
        {!product.inStock && (
          <span className="absolute left-3 top-3 rounded bg-ink/85 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-paper">
            Out of stock
          </span>
        )}
        {product.compareAtPrice && product.compareAtPrice > product.price && (
          <span className="absolute right-3 top-3 rounded bg-accent px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-paper">
            Sale
          </span>
        )}
      </Link>
      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-xs font-medium uppercase tracking-[0.15em] text-ink-soft">
          {product.sportLabel} · {product.category}
        </p>
        <h3 className="mt-1 font-display text-xl font-semibold leading-tight text-ink">
          <Link
            href={`/product/${product.slug}`}
            className="after:absolute after:inset-0 after:content-[''] hover:text-accent"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-ink-muted line-clamp-2">
          {product.shortDescription}
        </p>
        <div className="mt-auto flex items-baseline gap-2 pt-3">
          <span className="font-semibold text-ink">${product.price}</span>
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <span className="text-sm text-ink-soft line-through">
              ${product.compareAtPrice}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
