import type { Product } from "@/types/product";
import { CatalogFilters, CatalogSort, ResetCatalog } from "./CatalogControls";
import type { ProductFilters, getCatalogOptions } from "@/lib/utils/product-filters";
import { Pagination } from "@/components/ui/Pagination";
import type { CatalogSearchParams, paginateProducts } from "@/lib/utils/pagination";

import { ProductCard } from "./ProductCard";

export interface ProductCatalogProps {
  pagination: ReturnType<typeof paginateProducts<Product>>;
  searchParams: CatalogSearchParams;
  filters: ProductFilters;
  options: ReturnType<typeof getCatalogOptions>;
  datasetEmpty: boolean;
}

export function ProductCatalog({ pagination, searchParams, filters, options, datasetEmpty }: ProductCatalogProps) {
  const { products, totalProducts, totalPages, currentPage, startIndex, endIndex } = pagination;
  return (
    <section id="products" aria-labelledby="products-heading" className="container-page scroll-mt-6 py-12 sm:py-16">
      <h2 id="products-heading" className="text-center font-display text-section-heading text-foreground">
        EXPLORE OUR PRODUCTS
      </h2>
      {filters.q ? <p className="mt-3 break-words text-center text-muted-foreground">Results for “{filters.q}”</p> : null}
      <div className="mt-8 grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <aside className="hidden self-start rounded-card border border-border p-5 lg:block" aria-label="Product filters">
          <h3 className="mb-6 text-product-title">Filters</h3>
          <CatalogFilters options={options} />
        </aside>
        <div className="min-w-0">
          <details className="mb-6 rounded-card border border-border p-4 lg:hidden">
            <summary className="min-h-11 cursor-pointer font-bold">Filters</summary>
            <div className="pt-4"><CatalogFilters options={options} /></div>
          </details>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <p className="text-secondary text-muted-foreground" role="status">
              Showing {totalProducts === 0 ? 0 : startIndex + 1}–{endIndex} of {totalProducts} products
            </p>
            <CatalogSort />
          </div>
          {products.length === 0 ? (
            <div role="status" className="py-12 text-center text-muted-foreground">
              <h3 className="text-product-title text-foreground">
                {datasetEmpty ? "No products are available right now" : "No products found"}
              </h3>
              <p className="mt-3">
                {datasetEmpty ? "Please check back later." : "Try a different search or reset your filters."}
              </p>
              <ResetCatalog className="mt-4" />
            </div>
          ) : (
            <div className="mt-8 grid auto-rows-fr grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          <Pagination currentPage={currentPage} totalPages={totalPages} searchParams={searchParams} />
        </div>
      </div>
    </section>
  );
}
