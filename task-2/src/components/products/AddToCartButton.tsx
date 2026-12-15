"use client";

import { ShoppingCart } from "lucide-react";
import { useEffect, useRef } from "react";

import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/cart/CartProvider";
import type { CartProduct } from "@/types/cart";

import { QuantitySelector } from "./QuantitySelector";

export interface AddToCartButtonProps {
  product: CartProduct;
  quantity?: number;
  inlineQuantity?: boolean;
}

export function AddToCartButton({ product, quantity = 1, inlineQuantity = true }: AddToCartButtonProps) {
  const { items, isHydrated, addItem, updateQuantity, removeItem } = useCart();
  const controls = useRef<HTMLDivElement>(null);
  const hadFocus = useRef(false);
  const isOutOfStock = product.stock === 0;
  const item = items.find((entry) => entry.id === product.id);
  const savedQuantity = item?.quantity ?? 0;
  const showQuantity = inlineQuantity && isHydrated && savedQuantity > 0;
  const maximum = Math.min(product.stock, item?.stock ?? product.stock);
  const remaining = Math.max(0, product.stock - savedQuantity);
  const disabled = !isHydrated || isOutOfStock || remaining === 0
    || quantity < 1 || quantity > remaining;

  useEffect(() => {
    const container = controls.current;
    if (!hadFocus.current || !container) return;
    const active = document.activeElement;
    if (!container.contains(active) || (active instanceof HTMLButtonElement && active.disabled)) {
      container.querySelector<HTMLButtonElement>("button:not(:disabled)")?.focus({ preventScroll: true });
    }
  }, [showQuantity, savedQuantity]);

  return (
    <div
      ref={controls}
      data-cart-control={product.id}
      onFocusCapture={() => { hadFocus.current = true; }}
      onBlurCapture={(event) => { hadFocus.current = event.currentTarget.contains(event.relatedTarget); }}
    >
      {showQuantity ? (
        <QuantitySelector
          variant="cart"
          quantity={savedQuantity}
          maximum={maximum}
          label={`Cart quantity for ${product.title}`}
          removeLabel={`Remove ${product.title} from cart`}
          onIncrease={() => updateQuantity(product.id, (current) => Math.min(maximum, current + 1))}
          onDecrease={() => updateQuantity(product.id, (current) => Math.max(1, current - 1))}
          onRemove={() => removeItem(product.id)}
        />
      ) : (
        <Button
          fullWidth
          disabled={disabled}
          onClick={() => addItem(product, quantity)}
          className="gap-1 px-2 text-secondary sm:gap-2 sm:px-6 sm:text-action"
          data-product-id={product.id}
          data-quantity={quantity}
          aria-label={
            isOutOfStock
              ? `${product.title} is out of stock`
              : remaining === 0
                ? `Maximum stock for ${product.title} is already in your cart`
                : `Add ${product.title} to cart`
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
      )}
    </div>
  );
}
