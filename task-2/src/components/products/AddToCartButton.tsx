import { ShoppingCart } from "lucide-react";

import { Button } from "@/components/ui/Button";
import type { Product } from "@/types/product";

export interface AddToCartButtonProps {
  product: Pick<Product, "id" | "title" | "stock">;
  quantity?: number;
}

export function AddToCartButton({ product, quantity = 1 }: AddToCartButtonProps) {
  const isOutOfStock = product.stock === 0;

  return (
    <Button
      fullWidth
      disabled
      className="gap-1 px-2 text-secondary sm:gap-2 sm:px-6 sm:text-action"
      data-product-id={product.id}
      data-quantity={quantity}
      aria-label={
        isOutOfStock
          ? `${product.title} is out of stock`
          : `Add ${product.title} to cart (coming soon)`
      }
      icon={
        isOutOfStock ? undefined : (
          <ShoppingCart aria-hidden="true" size={18} strokeWidth={1.75} />
        )
      }
      variant={isOutOfStock ? "secondary" : "primary"}
    >
      {isOutOfStock ? "Out of stock" : "Add to cart"}
    </Button>
  );
}
