"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { sports } from "@/lib/sports";
import type { Product } from "@/lib/types";
import type { SportSlug } from "@/lib/types";

type Mode = "create" | "edit";

type Props = {
  mode: Mode;
  initial?: Product;
};

function sportLabelFor(slug: SportSlug): string {
  return sports.find((s) => s.slug === slug)?.label ?? slug;
}

export function ProductForm({ mode, initial }: Props) {
  const router = useRouter();
  const defaults = useMemo(
    () =>
      initial ?? {
        id: "",
        slug: "",
        name: "",
        brand: "",
        sport: "badminton" as SportSlug,
        sportLabel: "Badminton",
        category: "",
        price: 0,
        compareAtPrice: undefined as number | undefined,
        currency: "USD",
        image: "",
        images: [] as string[],
        shortDescription: "",
        description: "",
        inStock: true,
        rating: 4.5,
        reviewCount: 0,
        specs: [] as { label: string; value: string }[],
        tags: [] as string[],
      },
    [initial]
  );

  const [slug, setSlug] = useState(defaults.slug);
  const [name, setName] = useState(defaults.name);
  const [brand, setBrand] = useState(defaults.brand);
  const [sport, setSport] = useState<SportSlug>(defaults.sport);
  const [sportLabel, setSportLabel] = useState(defaults.sportLabel);
  const [category, setCategory] = useState(defaults.category);
  const [price, setPrice] = useState(String(defaults.price));
  const [compareAtPrice, setCompareAtPrice] = useState(
    defaults.compareAtPrice != null ? String(defaults.compareAtPrice) : ""
  );
  const [currency, setCurrency] = useState(defaults.currency);
  const [image, setImage] = useState(defaults.image);
  const [imagesText, setImagesText] = useState(
    (initial?.images ?? []).join("\n")
  );
  const [shortDescription, setShortDescription] = useState(
    defaults.shortDescription
  );
  const [description, setDescription] = useState(defaults.description);
  const [inStock, setInStock] = useState(defaults.inStock);
  const [rating, setRating] = useState(String(defaults.rating));
  const [reviewCount, setReviewCount] = useState(String(defaults.reviewCount));
  const [specs, setSpecs] = useState<{ label: string; value: string }[]>(
    defaults.specs.length ? defaults.specs : [{ label: "", value: "" }]
  );
  const [tagsText, setTagsText] = useState((initial?.tags ?? []).join(", "));
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  function onSportChange(next: SportSlug) {
    setSport(next);
    setSportLabel(sportLabelFor(next));
  }

  function parseImages(): string[] {
    const lines = imagesText
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
    return lines.length ? lines : image ? [image] : [];
  }

  function parseTags(): string[] {
    return tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const priceNum = parseFloat(price);
    const compareNum =
      compareAtPrice.trim() === "" ? null : parseFloat(compareAtPrice);
    const ratingNum = parseFloat(rating);
    const reviewNum = parseInt(reviewCount, 10);
    const images = parseImages();
    const tags = parseTags();
    const specRows = specs
      .map((s) => ({ label: s.label.trim(), value: s.value.trim() }))
      .filter((s) => s.label && s.value);

    const body = {
      slug: slug.trim(),
      name: name.trim(),
      brand: brand.trim(),
      sport,
      sportLabel: sportLabel.trim(),
      category: category.trim(),
      price: priceNum,
      compareAtPrice: compareNum,
      currency: currency.trim() || "USD",
      image: image.trim(),
      images,
      shortDescription: shortDescription.trim(),
      description: description.trim(),
      inStock,
      rating: ratingNum,
      reviewCount: reviewNum,
      specs: specRows,
      tags,
    };

    setPending(true);
    try {
      const url =
        mode === "create"
          ? "/api/admin/products"
          : `/api/admin/products/${initial!.id}`;
      const res = await fetch(url, {
        method: mode === "create" ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        slug?: string;
      };
      if (!res.ok) {
        setError(data.error ?? "Save failed");
        return;
      }
      router.push("/admin/products");
      router.refresh();
    } catch {
      setError("Network error");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      {error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </p>
      )}

      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-ink">Basics</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Slug (URL)
            </span>
            <input
              required
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="mt-1 w-full rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm"
              placeholder="e.g. wilson-blade-98"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Name
            </span>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Brand
            </span>
            <input
              required
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="mt-1 w-full rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Category
            </span>
            <input
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1 w-full rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Sport
            </span>
            <select
              value={sport}
              onChange={(e) => onSportChange(e.target.value as SportSlug)}
              className="mt-1 w-full rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm"
            >
              {sports.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Sport label (display)
            </span>
            <input
              required
              value={sportLabel}
              onChange={(e) => setSportLabel(e.target.value)}
              className="mt-1 w-full rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm"
            />
          </label>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-ink">Pricing</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Price
            </span>
            <input
              required
              type="number"
              min={0}
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="mt-1 w-full rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Compare at (optional)
            </span>
            <input
              type="number"
              min={0}
              step="0.01"
              value={compareAtPrice}
              onChange={(e) => setCompareAtPrice(e.target.value)}
              className="mt-1 w-full rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Currency
            </span>
            <input
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="mt-1 w-full rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm"
            />
          </label>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-ink">Images</h2>
        <p className="text-sm text-ink-muted">
          Use full HTTPS URLs. The primary image is shown first in listings.
        </p>
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
            Primary image URL
          </span>
          <input
            required
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="mt-1 w-full rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm"
            placeholder="https://..."
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
            Gallery (one URL per line)
          </span>
          <textarea
            value={imagesText}
            onChange={(e) => setImagesText(e.target.value)}
            rows={4}
            className="mt-1 w-full rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm font-mono"
            placeholder="https://..."
          />
        </label>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-ink">Copy</h2>
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
            Short description
          </span>
          <input
            required
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
            className="mt-1 w-full rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm"
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
            Full description
          </span>
          <textarea
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={6}
            className="mt-1 w-full rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm"
          />
        </label>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-ink">Stock & reviews</h2>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => setInStock(e.target.checked)}
            className="rounded border-ink/30"
          />
          <span className="text-sm text-ink">In stock</span>
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Rating (0–5)
            </span>
            <input
              required
              type="number"
              min={0}
              max={5}
              step="0.1"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="mt-1 w-full rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Review count
            </span>
            <input
              required
              type="number"
              min={0}
              step={1}
              value={reviewCount}
              onChange={(e) => setReviewCount(e.target.value)}
              className="mt-1 w-full rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm"
            />
          </label>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-ink">Specifications</h2>
        <div className="space-y-3">
          {specs.map((row, i) => (
            <div key={i} className="flex flex-wrap gap-2">
              <input
                placeholder="Label"
                value={row.label}
                onChange={(e) => {
                  const next = [...specs];
                  next[i] = { ...next[i], label: e.target.value };
                  setSpecs(next);
                }}
                className="min-w-[120px] flex-1 rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm"
              />
              <input
                placeholder="Value"
                value={row.value}
                onChange={(e) => {
                  const next = [...specs];
                  next[i] = { ...next[i], value: e.target.value };
                  setSpecs(next);
                }}
                className="min-w-[120px] flex-1 rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm"
              />
              <button
                type="button"
                className="rounded-md border border-ink/15 px-3 py-2 text-xs text-ink-muted hover:bg-paper-warm"
                onClick={() => setSpecs(specs.filter((_, j) => j !== i))}
              >
                Remove
              </button>
            </div>
          ))}
          <button
            type="button"
            className="text-sm font-medium text-accent hover:text-accent-hover"
            onClick={() => setSpecs([...specs, { label: "", value: "" }])}
          >
            + Add spec row
          </button>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-ink">Tags</h2>
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
            Comma-separated
          </span>
          <input
            value={tagsText}
            onChange={(e) => setTagsText(e.target.value)}
            className="mt-1 w-full rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm"
            placeholder="graphite, tournament"
          />
        </label>
      </section>

      <div className="flex flex-wrap gap-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-ink px-6 py-3 text-sm font-semibold text-paper hover:bg-ink-muted disabled:opacity-50"
        >
          {pending ? "Saving…" : mode === "create" ? "Create product" : "Save changes"}
        </button>
        <Link
          href="/admin/products"
          className="inline-flex items-center rounded-lg border border-ink/15 px-6 py-3 text-sm font-medium text-ink hover:bg-paper-warm"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
