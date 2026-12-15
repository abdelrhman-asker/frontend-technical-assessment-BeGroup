import type { Product } from "@/types/product";
import type { CatalogSearchParams } from "./pagination";
import { calculateDiscountedPrice, roundCurrency } from "./price";

export const SORT_OPTIONS = {
  default: "Default",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  "rating-desc": "Rating: High to Low",
  "name-asc": "Name: A to Z",
  "name-desc": "Name: Z to A",
} as const;

export type ProductSort = keyof typeof SORT_OPTIONS;

export interface ProductFilters {
  q: string;
  category: string;
  minPrice?: number;
  maxPrice?: number;
  sort: ProductSort;
}

function scalar(value: string | string[] | undefined): string {
  return typeof value === "string" ? value.trim() : "";
}

function price(value: string | string[] | undefined): number | undefined {
  const text = scalar(value);
  if (!/^\d+(\.\d+)?$/.test(text)) return undefined;
  const number = Number(text);
  return Number.isFinite(number) && number >= 0 && number <= Number.MAX_SAFE_INTEGER / 100
    ? roundCurrency(number)
    : undefined;
}

export function categoryLabel(category: string): string {
  return category.split("-").map((word) => {
    if (word === "mens") return "Men's";
    if (word === "womens") return "Women's";
    return word.charAt(0).toUpperCase() + word.slice(1);
  }).join(" ");
}

export function getCatalogOptions(products: readonly Product[]) {
  const prices = products.map((product) => calculateDiscountedPrice(product.price, product.discountPercentage));
  return {
    categories: [...new Set(products.map((product) => product.category))].sort(),
    minPrice: prices.length ? Math.min(...prices) : 0,
    maxPrice: prices.length ? Math.max(...prices) : 0,
  };
}

export function normalizeProductFilters(query: CatalogSearchParams, categories: readonly string[]): ProductFilters {
  const category = scalar(query.category);
  const sort = scalar(query.sort);
  let minPrice = price(query.minPrice);
  let maxPrice = price(query.maxPrice);
  if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
    [minPrice, maxPrice] = [maxPrice, minPrice];
  }
  return {
    q: scalar(query.q),
    category: categories.includes(category) ? category : "",
    minPrice,
    maxPrice,
    sort: Object.hasOwn(SORT_OPTIONS, sort) ? sort as ProductSort : "default",
  };
}

export function filterProducts(products: readonly Product[], filters: ProductFilters): Product[] {
  const search = filters.q.toLocaleLowerCase("en-US");
  const filtered = products.filter((product) => {
    const matchesSearch = [product.title, product.brand ?? "", product.category]
      .some((value) => value.toLocaleLowerCase("en-US").includes(search));
    const effectivePrice = calculateDiscountedPrice(product.price, product.discountPercentage);
    return matchesSearch && (!filters.category || product.category === filters.category)
      && (filters.minPrice === undefined || effectivePrice >= filters.minPrice)
      && (filters.maxPrice === undefined || effectivePrice <= filters.maxPrice);
  });
  const compare = (a: Product, b: Product): number => {
    switch (filters.sort) {
      case "price-asc": return calculateDiscountedPrice(a.price, a.discountPercentage) - calculateDiscountedPrice(b.price, b.discountPercentage);
      case "price-desc": return calculateDiscountedPrice(b.price, b.discountPercentage) - calculateDiscountedPrice(a.price, a.discountPercentage);
      case "rating-desc": return b.rating - a.rating;
      case "name-asc": return a.title.localeCompare(b.title, "en");
      case "name-desc": return b.title.localeCompare(a.title, "en");
      default: return 0;
    }
  };
  return filters.sort === "default" ? filtered : filtered.sort((a, b) => compare(a, b) || a.id - b.id);
}

export function filterSearchParams(filters: ProductFilters): CatalogSearchParams {
  return {
    q: filters.q || undefined,
    category: filters.category || undefined,
    minPrice: filters.minPrice?.toString(),
    maxPrice: filters.maxPrice?.toString(),
    sort: filters.sort === "default" ? undefined : filters.sort,
  };
}
