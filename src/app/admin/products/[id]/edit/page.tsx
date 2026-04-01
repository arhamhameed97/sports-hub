import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/ProductForm";
import { getProductById } from "@/lib/products";

export const dynamic = "force-dynamic";

type Props = { params: { id: string } };

export default async function EditProductPage({ params }: Props) {
  const product = await getProductById(params.id);
  if (!product) notFound();

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold text-ink">Edit product</h1>
      <p className="mt-2 text-sm text-ink-muted">
        Product ID: <span className="font-mono">{product.id}</span>
      </p>
      <div className="mt-10">
        <ProductForm mode="edit" initial={product} />
      </div>
    </div>
  );
}
