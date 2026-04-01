import Link from "next/link";
import { DeleteProductButton } from "@/components/admin/DeleteProductButton";
import { mapProduct } from "@/lib/products";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const rows = await prisma.product.findMany({ orderBy: { id: "asc" } });
  const products = rows.map(mapProduct);

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">Products</h1>
          <p className="mt-1 text-sm text-ink-muted">
            {products.length} product{products.length === 1 ? "" : "s"} in the catalogue.
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center justify-center rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:bg-ink-muted"
        >
          Add product
        </Link>
      </div>

      <div className="mt-10 overflow-x-auto rounded-xl border border-ink/10">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-ink/10 bg-paper-warm/80 text-xs font-semibold uppercase tracking-wider text-ink-soft">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-ink/5 last:border-0">
                <td className="px-4 py-3 font-medium text-ink">{p.name}</td>
                <td className="px-4 py-3 font-mono text-xs text-ink-muted">{p.slug}</td>
                <td className="px-4 py-3">
                  {p.currency} ${p.price}
                </td>
                <td className="px-4 py-3">{p.inStock ? "In stock" : "Out"}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-2">
                    <Link
                      href={`/admin/products/${p.id}/edit`}
                      className="rounded-md border border-ink/15 px-3 py-1.5 text-xs font-medium hover:bg-paper-warm"
                    >
                      Edit
                    </Link>
                    <DeleteProductButton productId={p.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
