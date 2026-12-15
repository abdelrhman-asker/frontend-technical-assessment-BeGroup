import { connection } from "next/server";

import { HeroSection } from "@/components/home/HeroSection";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { ProductLoadError } from "@/components/products/ProductLoadError";
import { ApiError } from "@/lib/api/client";
import { getProducts } from "@/lib/api/products";
import type { Product } from "@/types/product";
import { paginateProducts } from "@/lib/utils/pagination";
import type { CatalogSearchParams } from "@/lib/utils/pagination";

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

  return (
    <>
      <HeroSection />
      <ProductCatalog pagination={paginateProducts(products, query.page)} searchParams={query} />
    </>
  );
}
