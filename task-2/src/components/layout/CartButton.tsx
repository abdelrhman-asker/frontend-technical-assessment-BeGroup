"use client";

import { ShoppingCart } from "lucide-react";
import Link from "next/link";

import { useCart } from "@/context/cart/CartProvider";

export function CartButton() {
  const { itemCount, isHydrated } = useCart();
  return (
    <Link
      href="/cart"
      prefetch={false}
      aria-label={isHydrated ? `Shopping cart, ${itemCount} items` : "Shopping cart, loading"}
      className="relative flex size-11 items-center justify-center rounded-full text-foreground hover:bg-surface"
    >
      <ShoppingCart aria-hidden="true" size={21} strokeWidth={1.75} />
      {isHydrated && itemCount > 0 ? (
        <span aria-hidden="true" className="absolute right-0 top-0 min-w-5 rounded-control bg-primary px-1 text-center text-label text-primary-foreground">
          {itemCount > 99 ? "99+" : itemCount}
        </span>
      ) : null}
    </Link>
  );
}
