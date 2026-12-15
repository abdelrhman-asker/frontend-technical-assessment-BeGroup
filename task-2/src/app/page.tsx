import { connection } from "next/server";

import { HeroSection } from "@/components/home/HeroSection";
import { ProductSearchIndex } from "@/components/products/ProductSearchIndex";
import { calculateDiscountedPrice } from "@/lib/utils/price";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { ProductLoadError } from "@/components/products/ProductLoadError";
import { ApiError } from "@/lib/api/client";
import { getProducts } from "@/lib/api/products";
import type { Product } from "@/types/product";
import { paginateProducts } from "@/lib/utils/pagination";
import type { CatalogSearchParams } from "@/lib/utils/pagination";
import { filterProducts, filterSearchParams, getCatalogOptions, normalizeProductFilters } from "@/lib/utils/product-filters";

export default async function Home({ searchParams }: { searchParams: Promise<CatalogSearchParams> }) {
  await connection();
  const query = await searchParams;
  let products: Product[];
  try {
    products = await getProducts();
  } catch (error: unknown) {
    if (error instanceof ApiError && error.status === 429) {
      return (
        <ProductLoadError
          rateLimited
          retryAfterSeconds={error.retryAfterSeconds}
        />
      );
    }
    throw error;
  }

  const options = getCatalogOptions(products);
  const filters = normalizeProductFilters(query, options.categories);
  const matchingProducts = filterProducts(products, filters);

  return (
    <>
      <ProductSearchIndex products={products.map((product) => ({
        id: product.id,
        title: product.title,
        thumbnail: product.thumbnail,
        price: calculateDiscountedPrice(product.price, product.discountPercentage),
        brand: product.brand,
        category: product.category,
      }))} />
      <HeroSection />
      <ProductCatalog
        pagination={paginateProducts(matchingProducts, query.page)}
        searchParams={filterSearchParams(filters)}
        filters={filters}
        options={options}
        datasetEmpty={products.length === 0}
      />
    </>
  );
}
