"use client";

type Props = { productId: string };

export function DeleteProductButton({ productId }: Props) {
  return (
    <button
      type="button"
      className="rounded-md border border-red-200 bg-red-50 px-3 py-1.5 text-sm font-medium text-red-800 hover:bg-red-100"
      onClick={async () => {
        if (!confirm("Delete this product permanently?")) return;
        const res = await fetch(`/api/admin/products/${productId}`, {
          method: "DELETE",
        });
        if (res.ok) {
          window.location.href = "/admin/products";
        } else {
          const data = (await res.json().catch(() => ({}))) as { error?: string };
          alert(data.error ?? "Delete failed");
        }
      }}
    >
      Delete
    </button>
  );
}
