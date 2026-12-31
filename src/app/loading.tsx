export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8" role="status" aria-live="polite">
      <span className="sr-only">Loading…</span>
      <div className="h-3 w-24 animate-pulse rounded bg-line" />
      <div className="mt-4 h-10 w-2/3 max-w-lg animate-pulse rounded bg-line" />
      <div className="mt-3 h-4 w-1/2 max-w-md animate-pulse rounded bg-line/70" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="h-32 animate-pulse rounded-2xl border border-line bg-card/60" />
        <div className="h-32 animate-pulse rounded-2xl border border-line bg-card/60" />
      </div>
    </div>
  );
}
