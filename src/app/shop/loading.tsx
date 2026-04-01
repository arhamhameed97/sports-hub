export default function ShopLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="h-4 w-24 animate-pulse rounded bg-paper-deep" />
      <div className="mt-4 h-10 max-w-md animate-pulse rounded bg-paper-deep" />
      <div className="mt-4 h-5 max-w-lg animate-pulse rounded bg-paper-deep" />
      <div className="mt-10 h-12 max-w-xl animate-pulse rounded-lg bg-paper-deep" />
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="space-y-4">
            <div className="aspect-[3/4] animate-pulse rounded-lg bg-paper-deep" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-paper-deep" />
            <div className="h-4 w-full animate-pulse rounded bg-paper-deep" />
          </div>
        ))}
      </div>
    </div>
  );
}
