import { unstable_cache } from "next/cache";
import { cache } from "react";
import type { Product as PrismaProductRow } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { Product } from "@/lib/types";
import type { SportSlug } from "@/lib/types";

export function mapProduct(row: PrismaProductRow): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    brand: row.brand,
    sport: row.sport as SportSlug,
    sportLabel: row.sportLabel,
    category: row.category,
    price: row.price,
    compareAtPrice: row.compareAtPrice ?? undefined,
    currency: row.currency,
    image: row.image,
    images: row.images as string[],
    shortDescription: row.shortDescription,
    description: row.description,
    inStock: row.inStock,
    rating: row.rating,
    reviewCount: row.reviewCount,
    specs: row.specs as Product["specs"],
    tags: row.tags as string[],
  };
}

async function loadAllProducts(): Promise<Product[]> {
  const rows = await prisma.product.findMany({ orderBy: { id: "asc" } });
  return rows.map(mapProduct);
}

export const getProducts = unstable_cache(loadAllProducts, ["catalog-products"], {
  tags: ["products"],
});

export const getProductBySlug = cache(async (slug: string): Promise<Product | null> => {
  const row = await prisma.product.findUnique({ where: { slug } });
  return row ? mapProduct(row) : null;
});

export async function getProductById(id: string): Promise<Product | null> {
  const row = await prisma.product.findUnique({ where: { id } });
  return row ? mapProduct(row) : null;
}

export async function getRelated(product: Product, limit = 4): Promise<Product[]> {
  const all = await getProducts();
  return all
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.sport === product.sport || p.category === product.category)
    )
    .slice(0, limit);
}

/** Same sport, different category — for Frequently bought together */
export function getFrequentlyBoughtCompanions(
  product: Product,
  allProducts: Product[]
): Product[] {
  return allProducts
    .filter(
      (p) =>
        p.id !== product.id &&
        p.sport === product.sport &&
        p.category !== product.category
    )
    .slice(0, 2);
}
