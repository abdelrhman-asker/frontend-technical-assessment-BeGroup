import { Search } from "lucide-react";

type SearchBarProps = Readonly<{
  compact?: boolean;
}>;

export function SearchBar({ compact = false }: SearchBarProps) {
  if (compact) {
    return (
      <button
        type="button"
        disabled
        aria-label="Search products (coming soon)"
        className="flex size-11 items-center justify-center rounded-full text-muted-foreground disabled:opacity-60"
      >
        <Search aria-hidden="true" size={20} strokeWidth={1.75} />
      </button>
    );
  }

  return (
    <div className="relative w-full">
      <label htmlFor="product-search" className="sr-only">
        Search for products
      </label>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
        size={20}
        strokeWidth={1.75}
      />
      <input
        id="product-search"
        type="search"
        disabled
        placeholder="Search for products..."
        className="h-12 w-full rounded-control bg-surface py-3 pl-12 pr-5 text-body text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-60"
      />
    </div>
  );
}
