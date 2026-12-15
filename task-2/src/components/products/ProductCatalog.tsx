import type { Product } from "@/types/product";
import { Pagination } from "@/components/ui/Pagination";
import type { CatalogSearchParams, paginateProducts } from "@/lib/utils/pagination";

import { ProductCard } from "./ProductCard";

export interface ProductCatalogProps {
  pagination: ReturnType<typeof paginateProducts<Product>>;
  searchParams: CatalogSearchParams;
}

export function ProductCatalog({ pagination, searchParams }: ProductCatalogProps) {
  const { products, totalProducts, totalPages, currentPage, startIndex, endIndex } = pagination;
  return (
    <section id="products" aria-labelledby="products-heading" className="container-page scroll-mt-6 py-12 sm:py-16">
      <h2 id="products-heading" className="text-center font-display text-section-heading text-foreground">
        EXPLORE OUR PRODUCTS
      </h2>
      <p className="mt-3 text-center text-secondary text-muted-foreground">
        Showing {totalProducts === 0 ? 0 : startIndex + 1}–{endIndex} of {totalProducts} products
      </p>
      {products.length === 0 ? (
        <p role="status" className="py-12 text-center text-muted-foreground">
          No products are available right now. Please check back later.
        </p>
      ) : (
        <div className="mt-8 grid auto-rows-fr grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
      <Pagination currentPage={currentPage} totalPages={totalPages} searchParams={searchParams} />
    </section>
  );
}
