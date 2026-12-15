import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductDetails } from "@/components/products/ProductDetails";
import { ProductLoadError } from "@/components/products/ProductLoadError";
import { ApiError } from "@/lib/api/client";
import type { Product } from "@/types/product";

import { getProduct } from "./get-product";

type ProductPageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  try {
    const product = await getProduct((await params).id);
    return product
      ? { title: `${product.title} | SHOP.CO`, description: product.description }
      : { title: "Product Not Found | SHOP.CO", robots: { index: false } };
  } catch {
    return { title: "Product unavailable | SHOP.CO" };
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  let product: Product | null;
  try {
    product = await getProduct((await params).id);
  } catch (error: unknown) {
    if (error instanceof ApiError && error.status === 429) {
      return <ProductLoadError heading="Product temporarily unavailable" rateLimited retryAfterSeconds={error.retryAfterSeconds} />;
    }
    throw error;
  }
  if (!product) notFound();
  return <ProductDetails product={product} />;
}
