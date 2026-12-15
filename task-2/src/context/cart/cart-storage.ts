import { normalizeCartItems } from "@/lib/utils/cart";
import type { CartItem } from "@/types/cart";

export const CART_STORAGE_KEY = "shopco-cart-v1";

export function readCart(): { items: CartItem[]; storageAvailable: boolean } {
  try {
    const stored = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!stored) return { items: [], storageAvailable: true };
    let value: unknown;
    try {
      value = JSON.parse(stored);
    } catch {
      return { items: [], storageAvailable: true };
    }
    // Accept a legacy item array as well as the versioned envelope.
    if (Array.isArray(value)) return { items: normalizeCartItems(value), storageAvailable: true };
    if (typeof value === "object" && value !== null && "version" in value && value.version === 1 && "items" in value) {
      return { items: normalizeCartItems(value.items), storageAvailable: true };
    }
    return { items: [], storageAvailable: true };
  } catch {
    return { items: [], storageAvailable: false };
  }
}

export function writeCart(items: CartItem[]): boolean {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({ version: 1, items }));
    return true;
  } catch {
    return false;
  }
}
