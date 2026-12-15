"use client";

import { ProductLoadError } from "@/components/products/ProductLoadError";

export default function ProductError({ retry }: { error: unknown; retry: () => void }) {
  return <ProductLoadError heading="Product temporarily unavailable" retry={retry} />;
}
