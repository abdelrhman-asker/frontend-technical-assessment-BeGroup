"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/Button";
import { cancelCatalogDraft, useCatalogNavigation } from "@/lib/catalog-navigation";
import { categoryLabel, SORT_OPTIONS } from "@/lib/utils/product-filters";
import type { getCatalogOptions } from "@/lib/utils/product-filters";

interface CatalogControlsProps {
  options: ReturnType<typeof getCatalogOptions>;
}

export function ResetCatalog({ className = "" }: { className?: string }) {
  const { reset } = useCatalogNavigation();
  return <Button variant="secondary" onClick={reset} className={className}>Reset All</Button>;
}

export function CatalogFilters({ options }: CatalogControlsProps) {
  const { params, update, pending } = useCatalogNavigation();
  useEffect(() => () => cancelCatalogDraft("price"), []);

  return (
    <div className="space-y-6">
      <label className="block text-secondary font-medium">
        Category
        <select name="category" value={params.get("category") ?? ""} onChange={(event) => update("category", { category: event.target.value })} className="mt-2 min-h-11 w-full rounded-md border border-border bg-background px-3">
          <option value="">All Products</option>
          {options.categories.map((category) => <option key={category} value={category}>{categoryLabel(category)}</option>)}
        </select>
      </label>
      <fieldset className="space-y-3 pt-5">
        <legend className="pt-5 font-bold">Price (USD)</legend>
        <label className="block text-secondary">
          Minimum price
          <input name="minPrice" type="number" min="0" step="0.01" value={params.get("minPrice") ?? ""} onChange={(event) => update("price", { minPrice: event.target.value }, 500)} placeholder={options.minPrice.toString()} className="mt-2 min-h-11 w-full min-w-0 rounded-md border border-border px-3" />
        </label>
        <label className="block text-secondary">
          Maximum price
          <input name="maxPrice" type="number" min="0" step="0.01" value={params.get("maxPrice") ?? ""} onChange={(event) => update("price", { maxPrice: event.target.value }, 500)} placeholder={options.maxPrice.toString()} className="mt-2 min-h-11 w-full min-w-0 rounded-md border border-border px-3" />
        </label>
      </fieldset>
      <ResetCatalog className="w-full" />
      <span role="status" className="sr-only">{pending ? "Updating products" : ""}</span>
    </div>
  );
}

export function CatalogSort() {
  const { params, update } = useCatalogNavigation();
  const sort = params.get("sort") ?? "default";
  return (
    <label className="min-w-0 text-secondary">
      Sort by
      <select name="sort" value={Object.hasOwn(SORT_OPTIONS, sort) ? sort : "default"} onChange={(event) => update("sort", { sort: event.target.value })} className="mt-1 min-h-11 w-full rounded-md border border-border bg-background px-2">
        {Object.entries(SORT_OPTIONS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
    </label>
  );
}
