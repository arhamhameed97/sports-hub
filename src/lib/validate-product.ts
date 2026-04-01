import type { SportSlug } from "@/lib/types";

const SPORTS: SportSlug[] = [
  "badminton",
  "tennis",
  "basketball",
  "football",
  "running",
  "training",
];

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type ProductPayload = {
  id?: string;
  slug: string;
  name: string;
  brand: string;
  sport: SportSlug;
  sportLabel: string;
  category: string;
  price: number;
  compareAtPrice: number | null;
  currency: string;
  image: string;
  images: string[];
  shortDescription: string;
  description: string;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  specs: { label: string; value: string }[];
  tags: string[];
};

function isSportSlug(s: string): s is SportSlug {
  return SPORTS.includes(s as SportSlug);
}

export function parseProductPayload(
  body: unknown
): ProductPayload | { error: string } {
  if (typeof body !== "object" || body === null) {
    return { error: "Body must be a JSON object" };
  }
  const o = body as Record<string, unknown>;

  const slug = typeof o.slug === "string" ? o.slug.trim() : "";
  if (!slug || !SLUG_RE.test(slug)) {
    return { error: "Invalid slug (use lowercase letters, numbers, hyphens)" };
  }

  const sportRaw = typeof o.sport === "string" ? o.sport : "";
  if (!isSportSlug(sportRaw)) {
    return { error: "Invalid sport" };
  }

  const name = typeof o.name === "string" ? o.name.trim() : "";
  const brand = typeof o.brand === "string" ? o.brand.trim() : "";
  const sportLabel = typeof o.sportLabel === "string" ? o.sportLabel.trim() : "";
  const category = typeof o.category === "string" ? o.category.trim() : "";
  if (!name || !brand || !sportLabel || !category) {
    return { error: "name, brand, sportLabel, and category are required" };
  }

  const price = typeof o.price === "number" ? o.price : Number(o.price);
  if (!Number.isFinite(price) || price < 0) {
    return { error: "Invalid price" };
  }

  let compareAtPrice: number | null = null;
  if (o.compareAtPrice !== undefined && o.compareAtPrice !== null && o.compareAtPrice !== "") {
    const c = typeof o.compareAtPrice === "number" ? o.compareAtPrice : Number(o.compareAtPrice);
    if (!Number.isFinite(c) || c < 0) return { error: "Invalid compareAtPrice" };
    compareAtPrice = c;
  }

  const currency =
    typeof o.currency === "string" && o.currency.trim() ? o.currency.trim() : "USD";
  const image = typeof o.image === "string" ? o.image.trim() : "";
  if (!image || !image.startsWith("http")) {
    return { error: "image must be a valid URL" };
  }

  let images: string[] = [];
  if (Array.isArray(o.images)) {
    images = o.images.filter((x): x is string => typeof x === "string" && x.startsWith("http"));
  }
  if (images.length === 0) images = [image];

  const shortDescription =
    typeof o.shortDescription === "string" ? o.shortDescription.trim() : "";
  const description = typeof o.description === "string" ? o.description.trim() : "";
  if (!shortDescription || !description) {
    return { error: "shortDescription and description are required" };
  }

  const inStock = Boolean(o.inStock);

  const rating =
    typeof o.rating === "number" ? o.rating : Number(o.rating);
  const reviewCount =
    typeof o.reviewCount === "number" ? o.reviewCount : Number(o.reviewCount);
  if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
    return { error: "rating must be between 0 and 5" };
  }
  if (!Number.isFinite(reviewCount) || reviewCount < 0 || !Number.isInteger(reviewCount)) {
    return { error: "reviewCount must be a non-negative integer" };
  }

  let specs: { label: string; value: string }[] = [];
  if (Array.isArray(o.specs)) {
    for (const row of o.specs) {
      if (
        typeof row === "object" &&
        row !== null &&
        typeof (row as { label?: string }).label === "string" &&
        typeof (row as { value?: string }).value === "string"
      ) {
        specs.push({
          label: (row as { label: string }).label.trim(),
          value: (row as { value: string }).value.trim(),
        });
      }
    }
  }

  let tags: string[] = [];
  if (Array.isArray(o.tags)) {
    tags = o.tags
      .filter((t): t is string => typeof t === "string")
      .map((t) => t.trim())
      .filter(Boolean);
  }

  const id = typeof o.id === "string" && o.id.trim() ? o.id.trim() : undefined;

  return {
    id,
    slug,
    name,
    brand,
    sport: sportRaw,
    sportLabel,
    category,
    price,
    compareAtPrice,
    currency,
    image,
    images,
    shortDescription,
    description,
    inStock,
    rating,
    reviewCount,
    specs,
    tags,
  };
}
