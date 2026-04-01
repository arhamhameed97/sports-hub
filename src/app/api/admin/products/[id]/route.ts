import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { mapProduct } from "@/lib/products";
import { prisma } from "@/lib/prisma";
import { revalidateCatalog } from "@/lib/revalidate-catalog";
import { parseProductPayload } from "@/lib/validate-product";
import { revalidatePath } from "next/cache";

type Ctx = { params: { id: string } };

export async function GET(_request: Request, { params }: Ctx) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const row = await prisma.product.findUnique({ where: { id: params.id } });
  if (!row) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(mapProduct(row));
}

export async function PATCH(request: Request, { params }: Ctx) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const existing = await prisma.product.findUnique({ where: { id: params.id } });
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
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

  if (data.slug !== existing.slug) {
    const clash = await prisma.product.findUnique({ where: { slug: data.slug } });
    if (clash && clash.id !== params.id) {
      return NextResponse.json({ error: "Slug already in use" }, { status: 409 });
    }
  }

  const row = await prisma.product.update({
    where: { id: params.id },
    data: {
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
  if (existing.slug !== row.slug) {
    revalidatePath(`/product/${existing.slug}`);
  }
  return NextResponse.json(mapProduct(row));
}

export async function DELETE(_request: Request, { params }: Ctx) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const existing = await prisma.product.findUnique({ where: { id: params.id } });
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await prisma.product.delete({ where: { id: params.id } });
  revalidateCatalog();
  revalidatePath(`/product/${existing.slug}`);
  return NextResponse.json({ ok: true });
}
