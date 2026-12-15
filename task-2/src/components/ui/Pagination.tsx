import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

import type { CatalogSearchParams } from "@/lib/utils/pagination";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  searchParams?: CatalogSearchParams;
}

export function Pagination({ currentPage, totalPages, searchParams = {} }: PaginationProps) {
  if (totalPages <= 1) return null;

  function href(page: number) {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(searchParams)) {
      if (key === "page" || value === undefined) continue;
      for (const item of Array.isArray(value) ? value : [value]) query.append(key, item);
    }
    if (page !== 1) query.set("page", String(page));
    const serialized = query.toString();
    return `/${serialized ? `?${serialized}` : ""}#products`;
  }

  const pages = Array.from(new Set([
    1,
    totalPages,
    ...Array.from({ length: 3 }, (_, index) =>
      Math.min(Math.max(currentPage - 1, 1), Math.max(totalPages - 2, 1)) + index,
    ).filter((page) => page <= totalPages),
  ])).sort((a, b) => a - b);
  const control = "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-border px-3 text-secondary font-medium hover:bg-surface";

  return (
    <nav aria-label="Product catalog pagination" className="mt-8 flex flex-wrap items-center justify-between gap-x-1 gap-y-3 border-t border-border pt-5">
      {currentPage > 1 ? (
        <Link href={href(currentPage - 1)} prefetch={false} className={control} aria-label="Previous page">
          <ArrowLeft aria-hidden="true" size={18} /><span className="hidden sm:inline">Previous</span>
        </Link>
      ) : (
        <span aria-disabled="true" aria-label="Previous page" className={control}>
          <ArrowLeft aria-hidden="true" size={18} /><span className="hidden sm:inline">Previous</span>
        </span>
      )}
      <ul className="order-last flex w-full items-center justify-center gap-0.5 sm:order-none sm:w-auto">
        {pages.map((page, index) => (
          <li key={page} className="flex items-center">
            {index > 0 && page - pages[index - 1] > 1 ? (
              <span aria-hidden="true" className="flex h-11 w-6 items-center justify-center text-muted-foreground">…</span>
            ) : null}
            <Link
              href={href(page)}
              prefetch={false}
              aria-label={`Page ${page}`}
              aria-current={page === currentPage ? "page" : undefined}
              className={`flex h-11 w-8 items-center justify-center rounded-sm text-secondary hover:bg-surface sm:w-10 ${page === currentPage ? "bg-surface font-bold text-foreground" : "text-muted-foreground"}`}
            >
              {page}
            </Link>
          </li>
        ))}
      </ul>
      {currentPage < totalPages ? (
        <Link href={href(currentPage + 1)} prefetch={false} className={control} aria-label="Next page">
          <span className="hidden sm:inline">Next</span><ArrowRight aria-hidden="true" size={18} />
        </Link>
      ) : (
        <span aria-disabled="true" aria-label="Next page" className={control}>
          <span className="hidden sm:inline">Next</span><ArrowRight aria-hidden="true" size={18} />
        </span>
      )}
    </nav>
  );
}
