export default function ProductLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="h-4 w-48 animate-pulse rounded bg-paper-deep" />
      <div className="mt-10 grid gap-12 lg:grid-cols-2">
        <div className="aspect-[3/4] animate-pulse rounded-2xl bg-paper-deep" />
        <div className="space-y-4">
          <div className="h-6 w-32 animate-pulse rounded bg-paper-deep" />
          <div className="h-12 max-w-md animate-pulse rounded bg-paper-deep" />
          <div className="h-24 animate-pulse rounded bg-paper-deep" />
        </div>
      </div>
    </div>
  );
}
