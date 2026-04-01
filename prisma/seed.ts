import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { products } from "../src/data/products";

const prisma = new PrismaClient();

async function main() {
  for (const p of products) {
    await prisma.product.upsert({
      where: { id: p.id },
      create: {
        id: p.id,
        slug: p.slug,
        name: p.name,
        brand: p.brand,
        sport: p.sport,
        sportLabel: p.sportLabel,
        category: p.category,
        price: p.price,
        compareAtPrice: p.compareAtPrice ?? null,
        currency: p.currency,
        image: p.image,
        images: p.images,
        shortDescription: p.shortDescription,
        description: p.description,
        inStock: p.inStock,
        rating: p.rating,
        reviewCount: p.reviewCount,
        specs: p.specs,
        tags: p.tags,
      },
      update: {
        slug: p.slug,
        name: p.name,
        brand: p.brand,
        sport: p.sport,
        sportLabel: p.sportLabel,
        category: p.category,
        price: p.price,
        compareAtPrice: p.compareAtPrice ?? null,
        currency: p.currency,
        image: p.image,
        images: p.images,
        shortDescription: p.shortDescription,
        description: p.description,
        inStock: p.inStock,
        rating: p.rating,
        reviewCount: p.reviewCount,
        specs: p.specs,
        tags: p.tags,
      },
    });
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
