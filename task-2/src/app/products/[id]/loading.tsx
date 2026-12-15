export default function ProductLoading() {
  return (
    <section aria-busy="true" aria-label="Loading product" className="container-page py-8">
      <p role="status" className="sr-only">Loading product details…</p>
      <div aria-hidden="true" className="animate-pulse motion-reduce:animate-none">
        <div className="mb-6 h-5 w-2/3 rounded-sm bg-surface" />
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <div className="aspect-square rounded-card bg-surface" />
            <div className="mt-3 flex gap-3">{[0, 1, 2].map((key) => <div key={key} className="size-20 rounded-card bg-surface" />)}</div>
          </div>
          <div className="space-y-5">
            <div className="h-24 rounded-md bg-surface" />
            <div className="h-5 w-1/2 rounded-sm bg-surface" />
            <div className="h-9 w-2/3 rounded-sm bg-surface" />
            <div className="h-32 rounded-md bg-surface" />
            <div className="h-5 w-1/3 rounded-sm bg-surface" />
            <div className="h-12 rounded-control bg-surface" />
          </div>
        </div>
      </div>
    </section>
  );
}
