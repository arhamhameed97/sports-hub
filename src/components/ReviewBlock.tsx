import type { Product } from "@/lib/types";

const demoReviews = [
  {
    id: "r1",
    author: "M. Chen",
    verified: true,
    rating: 5,
    title: "Exactly as described",
    body: "Shipped fast. Packaging was minimal but protective. Would buy again from this shop.",
    helpful: 24,
  },
  {
    id: "r2",
    author: "Alex R.",
    verified: false,
    rating: 4,
    title: "Solid, minor break-in",
    body: "Took a few sessions to feel natural. After that, no complaints.",
    helpful: 8,
  },
];

type Props = { product: Product };

export function ReviewBlock({ product }: Props) {
  return (
    <section className="mt-20 border-t border-ink/10 pt-16" aria-labelledby="reviews-heading">
      <h2 id="reviews-heading" className="font-display text-display-lg text-ink">
        Reviews
      </h2>
      <p className="mt-2 text-sm text-ink-muted">
        Sample reviews for prototype — moderation and photo uploads would live in admin.
      </p>
      <div className="mt-10 space-y-8">
        {demoReviews.map((r) => (
          <article
            key={r.id}
            className="rounded-xl border border-ink/10 bg-paper p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-center gap-3">
              <div className="font-semibold text-ink">{r.author}</div>
              {r.verified && (
                <span className="rounded bg-court/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-court">
                  Verified purchase
                </span>
              )}
              <span className="text-sm text-ink-soft" aria-label={`${r.rating} out of 5 stars`}>
                {"★".repeat(r.rating)}
                {"☆".repeat(5 - r.rating)}
              </span>
            </div>
            <h3 className="mt-3 font-display text-lg font-semibold text-ink">{r.title}</h3>
            <p className="mt-2 text-ink-muted leading-relaxed">{r.body}</p>
            <p className="mt-4 text-xs text-ink-soft">
              {r.helpful} people found this helpful · demo
            </p>
          </article>
        ))}
      </div>
      <p className="mt-8 text-sm text-ink-muted">
        Showing reviews for <strong className="text-ink">{product.name}</strong> — aggregate
        rating {product.rating} from {product.reviewCount} reviews (illustrative).
      </p>
    </section>
  );
}
