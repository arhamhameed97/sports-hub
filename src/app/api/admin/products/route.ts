import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { mapProduct } from "@/lib/products";
import { prisma } from "@/lib/prisma";
import { revalidateCatalog } from "@/lib/revalidate-catalog";
import { parseProductPayload } from "@/lib/validate-product";

export async function GET() {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const rows = await prisma.product.findMany({ orderBy: { id: "asc" } });
  return NextResponse.json(rows.map(mapProduct));
}

export async function POST(request: Request) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = parseProductPayload(json);
  if ("error" in parsed) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }
  const data = parsed;

  const existing = await prisma.product.findUnique({ where: { slug: data.slug } });
  if (existing) {
    return NextResponse.json({ error: "Slug already in use" }, { status: 409 });
  }

  const id = data.id ?? randomUUID();

  const row = await prisma.product.create({
    data: {
      id,
      slug: data.slug,
      name: data.name,
      brand: data.brand,
      sport: data.sport,
      sportLabel: data.sportLabel,
      category: data.category,
      price: data.price,
      compareAtPrice: data.compareAtPrice,
      currency: data.currency,
      image: data.image,
      images: data.images,
      shortDescription: data.shortDescription,
      description: data.description,
      inStock: data.inStock,
      rating: data.rating,
      reviewCount: data.reviewCount,
      specs: data.specs,
      tags: data.tags,
    },
  });

  revalidateCatalog(row.slug);
  return NextResponse.json(mapProduct(row), { status: 201 });
}
