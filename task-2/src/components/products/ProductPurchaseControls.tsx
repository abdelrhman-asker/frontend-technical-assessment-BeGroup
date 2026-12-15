"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";

import type { Product } from "@/types/product";

import { AddToCartButton } from "./AddToCartButton";

export function ProductPurchaseControls({ product }: { product: Pick<Product, "id" | "title" | "stock"> }) {
  const [quantity, setQuantity] = useState(product.stock > 0 ? 1 : 0);
  return (
    <div className="flex flex-wrap items-center gap-4 border-t border-border pt-6">
      <div role="group" aria-label="Product quantity" className="flex min-h-12 items-center rounded-control bg-surface">
        <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="flex size-12 items-center justify-center rounded-full hover:bg-border">
          <Minus aria-hidden="true" size={18} />
        </button>
        <output aria-label="Quantity" aria-live="polite" className="min-w-8 text-center tabular-nums">{quantity}</output>
        <button type="button" aria-label="Increase quantity" disabled={quantity >= product.stock} onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))} className="flex size-12 items-center justify-center rounded-full hover:bg-border">
          <Plus aria-hidden="true" size={18} />
        </button>
      </div>
      <div className="min-w-40 flex-1">
        <AddToCartButton product={product} quantity={quantity} />
      </div>
    </div>
  );
}
