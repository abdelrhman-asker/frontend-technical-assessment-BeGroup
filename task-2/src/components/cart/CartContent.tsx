"use client";

import { ImageIcon, ShoppingCart, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { useCart } from "@/context/cart/CartProvider";
import { ProductPrice } from "@/components/products/ProductPrice";
import { QuantitySelector } from "@/components/products/QuantitySelector";
import { buttonStyles } from "@/components/ui/Button";
import { cartLineTotal } from "@/lib/utils/cart";
import { formatUsd } from "@/lib/utils/price";
import type { CartItem } from "@/types/cart";

function CartThumbnail({ item }: { item: CartItem }) {
  const [failed, setFailed] = useState(false);
  const supported = /^https:\/\/cdn\.dummyjson\.com\/product-images\/[^?#]+$/.test(item.thumbnail);
  return (
    <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-card bg-surface">
      {supported && !failed ? (
        <Image src={item.thumbnail} alt={item.title} width={124} height={124} sizes="(max-width: 639px) 99px, 124px" onError={() => setFailed(true)} className="size-full object-contain p-2" />
      ) : (
        <span role="img" aria-label={`${item.title} image unavailable`}><ImageIcon aria-hidden="true" size={28} className="text-muted-foreground" /></span>
      )}
    </div>
  );
}

export function CartContent() {
  const { items, itemCount, subtotal, discountTotal, total, isHydrated, removeItem, updateQuantity } = useCart();
  if (!isHydrated) {
    return (
      <div role="status" aria-busy="true" className="mt-6 rounded-card border border-border p-8">
        Loading your cart…
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <section className="py-16 text-center">
        <ShoppingCart aria-hidden="true" size={48} className="mx-auto text-muted-foreground" />
        <h2 className="mt-5 font-display text-section-heading">Your cart is empty</h2>
        <p className="mt-4 text-muted-foreground">Explore the catalog and add something you like.</p>
        <Link href="/#products" prefetch={false} className={buttonStyles({ className: "mt-6" })}>Continue Shopping</Link>
      </section>
    );
  }

  return (
    <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <section aria-label="Cart items" className="min-w-0 rounded-card border border-border px-4 py-1 sm:px-6">
        {items.map((item) => (
          <article key={item.id} className="grid min-w-0 grid-cols-[99px_minmax(0,1fr)_2.75rem] gap-x-3 gap-y-3 border-b border-border py-5 last:border-b-0 sm:grid-cols-[124px_minmax(0,1fr)_2.75rem] sm:gap-x-4">
            <Link href={`/products/${item.id}`} prefetch={false} className="self-start rounded-card">
              <CartThumbnail key={item.thumbnail} item={item} />
            </Link>
            <div className="min-w-0">
              <h2 className="break-words text-body font-bold sm:text-product-title">
                <Link href={`/products/${item.id}`} prefetch={false} className="hover:text-muted-foreground">{item.title}</Link>
              </h2>
              <p className="mt-2 text-label text-muted-foreground">Unit price</p>
              <ProductPrice price={item.price} discountPercentage={item.discountPercentage} />
            </div>
            <button type="button" aria-label={`Remove ${item.title} from cart`} onClick={() => removeItem(item.id)} className="flex size-11 items-center justify-center rounded-full text-error-foreground hover:bg-discount-surface">
              <Trash2 aria-hidden="true" size={20} />
            </button>
            <div className="col-span-3 flex flex-wrap items-center justify-between gap-3">
              <QuantitySelector quantity={item.quantity} maximum={item.stock} onChange={(quantity) => updateQuantity(item.id, quantity)} label={`Quantity for ${item.title}`} />
              <p className="min-w-0 break-words text-secondary text-muted-foreground">
                Line total <span className="font-bold text-foreground">{formatUsd(cartLineTotal(item))}</span>
              </p>
            </div>
          </article>
        ))}
      </section>

      <section aria-labelledby="order-summary-heading" className="min-w-0 rounded-card border border-border p-5 sm:p-6">
        <h2 id="order-summary-heading" className="text-component-heading">Order Summary</h2>
        <p className="mt-2 text-secondary text-muted-foreground">{itemCount} items</p>
        <dl className="mt-6 space-y-4 tabular-nums">
          <div className="flex flex-wrap justify-between gap-2"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatUsd(subtotal)}</dd></div>
          {discountTotal > 0 ? (
            <div className="flex flex-wrap justify-between gap-2"><dt className="text-muted-foreground">Discount</dt><dd className="text-discount-foreground">−{formatUsd(discountTotal)}</dd></div>
          ) : null}
          <div className="flex flex-wrap justify-between gap-2 border-t border-border pt-4 text-product-title"><dt>Total</dt><dd>{formatUsd(total)}</dd></div>
        </dl>
        <Link href="/#products" prefetch={false} className={buttonStyles({ fullWidth: true, className: "mt-6" })}>Continue Shopping</Link>
        <p className="mt-4 text-label text-muted-foreground">Prices and stock reflect when you added each item. Adding it again updates its price and availability.</p>
      </section>
    </div>
  );
}
