import { PRODUCTS_PER_PAGE } from "@/lib/utils/pagination";

export default function Loading() {
  return (
    <section aria-busy="true" aria-label="Loading products" className="container-page py-12 sm:py-16">
      <p role="status" className="text-center text-muted-foreground">Loading products…</p>
      <div aria-hidden="true" className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: PRODUCTS_PER_PAGE }, (_, index) => (
          <div key={index} className="min-w-0 animate-pulse motion-reduce:animate-none">
            <div className="aspect-square rounded-card bg-surface" />
            <div className="mt-4 h-12 rounded-sm bg-surface" />
            <div className="mt-2 h-5 w-3/4 rounded-sm bg-surface" />
            <div className="mt-2 h-8 rounded-sm bg-surface" />
            <div className="mt-4 h-11 rounded-control bg-surface" />
          </div>
        ))}
      </div>
    </section>
  );
}
