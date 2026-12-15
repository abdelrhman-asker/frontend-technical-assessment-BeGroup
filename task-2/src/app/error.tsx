"use client";

import { ProductLoadError } from "@/components/products/ProductLoadError";

export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return <ProductLoadError retry={retry} />;
}
