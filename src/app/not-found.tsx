import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-32 text-center">
      <p className="font-display text-6xl font-semibold text-ink/20">404</p>
      <h1 className="mt-4 font-display text-3xl text-ink">Page not found</h1>
      <p className="mt-4 text-ink-muted">
        That product or page does not exist in this demo catalogue.
      </p>
      <Link
        href="/shop"
        className="mt-8 inline-block rounded-md bg-court px-6 py-3 text-sm font-semibold text-paper hover:bg-court-light"
      >
        Go to shop
      </Link>
    </div>
  );
}
