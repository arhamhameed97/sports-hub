export type SportSlug =
  | "badminton"
  | "tennis"
  | "basketball"
  | "football"
  | "running"
  | "training";

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  sport: SportSlug;
  sportLabel: string;
  category: string;
  price: number;
  compareAtPrice?: number;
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

export type CartLine = {
  productId: string;
  qty: number;
};
