import type { CartItem, CartProduct } from "@/types/cart";

import { calculateDiscountedPrice, roundCurrency } from "./price";

export function toCartProduct(product: CartProduct): CartProduct {
  return {
    id: product.id,
    title: product.title,
    thumbnail: product.thumbnail,
    price: product.price,
    discountPercentage: product.discountPercentage,
    stock: product.stock,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isCartProduct(value: unknown): value is CartProduct {
  return isRecord(value)
    && typeof value.id === "number" && Number.isSafeInteger(value.id) && value.id > 0
    && typeof value.title === "string" && value.title.trim().length > 0
    && typeof value.thumbnail === "string"
    && typeof value.price === "number" && Number.isFinite(value.price) && value.price >= 0
    && Number.isSafeInteger(Math.round(value.price * 100))
    && typeof value.discountPercentage === "number" && Number.isFinite(value.discountPercentage)
    && value.discountPercentage >= 0 && value.discountPercentage <= 100
    && typeof value.stock === "number" && Number.isSafeInteger(value.stock) && value.stock >= 0;
}

export function isCartQuantity(value: number): boolean {
  return Number.isSafeInteger(value) && value > 0;
}

function cents(value: number): number {
  return Math.round(roundCurrency(value) * 100);
}

export function cartLineTotal(item: CartItem): number {
  return cents(calculateDiscountedPrice(item.price, item.discountPercentage)) * item.quantity / 100;
}

export function cartTotals(items: readonly CartItem[]) {
  let subtotalCents = 0;
  let totalCents = 0;
  let itemCount = 0;
  for (const item of items) {
    subtotalCents += cents(item.price) * item.quantity;
    totalCents += cents(calculateDiscountedPrice(item.price, item.discountPercentage)) * item.quantity;
    itemCount += item.quantity;
  }
  return {
    itemCount,
    subtotal: subtotalCents / 100,
    discountTotal: (subtotalCents - totalCents) / 100,
    total: totalCents / 100,
    isSafe: Number.isSafeInteger(subtotalCents) && Number.isSafeInteger(totalCents) && Number.isSafeInteger(itemCount),
  };
}

export function normalizeCartItems(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];
  const items = new Map<number, CartItem>();
  for (const entry of value) {
    if (!isRecord(entry)) continue;
    const savedQuantity = entry.quantity;
    if (typeof savedQuantity !== "number" || !isCartQuantity(savedQuantity)
      || !isCartProduct(entry) || entry.stock === 0) continue;
    const quantity = Math.min(entry.stock, savedQuantity + (items.get(entry.id)?.quantity ?? 0));
    const item = { ...toCartProduct(entry), quantity };
    const candidate = [...items.values()].filter((existing) => existing.id !== item.id).concat(item);
    if (cartTotals(candidate).isSafe) items.set(item.id, item);
  }
  return [...items.values()];
}
