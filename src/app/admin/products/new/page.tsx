import { ProductForm } from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-semibold text-ink">New product</h1>
      <p className="mt-2 text-sm text-ink-muted">
        Slugs must be unique and use lowercase letters, numbers, and hyphens only.
      </p>
      <div className="mt-10">
        <ProductForm mode="create" />
      </div>
    </div>
  );
}
