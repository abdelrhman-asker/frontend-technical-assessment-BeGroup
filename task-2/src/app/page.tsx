import { connection } from "next/server";

import { HeroSection } from "@/components/home/HeroSection";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { ProductLoadError } from "@/components/products/ProductLoadError";
import { ApiError } from "@/lib/api/client";
import { getProducts } from "@/lib/api/products";
import type { Product } from "@/types/product";

export default async function Home() {
  await connection();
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
      <ProductCatalog products={products} />
    </>
  );
}
