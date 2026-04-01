import Link from "next/link";
import { LogoutButton } from "@/components/admin/LogoutButton";

export default function AdminProductsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-ink/10 bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-6">
            <Link href="/admin/products" className="font-display text-xl font-semibold text-ink">
              Fieldline Admin
            </Link>
            <nav className="flex gap-4 text-sm">
              <Link href="/admin/products" className="text-ink-muted hover:text-ink">
                Products
              </Link>
              <Link
                href="/admin/products/new"
                className="font-medium text-accent hover:text-accent-hover"
              >
                New product
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm text-ink-muted hover:text-ink">
              View storefront
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-4 py-10">{children}</div>
    </div>
  );
}
