"use client";

import { useEffect, useSyncExternalStore } from "react";

export interface ProductSearchEntry {
  id: number;
  title: string;
  thumbnail: string;
  price: number;
  brand?: string;
  category: string;
}

const empty: readonly ProductSearchEntry[] = [];
let index: readonly ProductSearchEntry[] = empty;
const listeners = new Set<() => void>();

export function ProductSearchIndex({ products }: { products: ProductSearchEntry[] }) {
  useEffect(() => {
    index = products;
    listeners.forEach((listener) => listener());
    return () => {
      if (index === products) {
        index = empty;
        listeners.forEach((listener) => listener());
      }
    };
  }, [products]);
  return null;
}

export function useProductSearchIndex() {
  return useSyncExternalStore(
    (listener) => { listeners.add(listener); return () => { listeners.delete(listener); }; },
    () => index,
    () => empty,
  );
}
