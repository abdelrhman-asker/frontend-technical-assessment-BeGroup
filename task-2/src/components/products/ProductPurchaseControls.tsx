"use client";

import { useState } from "react";

import { useCart } from "@/context/cart/CartProvider";
import type { CartProduct } from "@/types/cart";

import { AddToCartButton } from "./AddToCartButton";
import { QuantitySelector } from "./QuantitySelector";

export function ProductPurchaseControls({ product }: { product: CartProduct }) {
  const { items, isHydrated } = useCart();
  const savedQuantity = items.find((item) => item.id === product.id)?.quantity ?? 0;
  const remaining = Math.max(0, product.stock - savedQuantity);
  const [selected, setSelected] = useState(1);
  const quantity = remaining > 0 ? Math.min(selected, remaining) : 0;
  return (
    <div className="flex flex-wrap items-center gap-4 border-t border-border pt-6">
      <QuantitySelector quantity={quantity} maximum={remaining} onChange={setSelected} disabled={!isHydrated} />
      <div className="min-w-40 flex-1">
        <AddToCartButton product={product} quantity={quantity} inlineQuantity={false} />
      </div>
    </div>
  );
}
