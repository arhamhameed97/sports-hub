import { revalidatePath, revalidateTag } from "next/cache";

/** Call after product create/update/delete */
export function revalidateCatalog(slug?: string) {
  revalidateTag("products");
  revalidatePath("/");
  revalidatePath("/shop");
  if (slug) revalidatePath(`/product/${slug}`);
}
