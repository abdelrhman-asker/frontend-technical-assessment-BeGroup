export const PRODUCTS_PER_PAGE = 8;

export type CatalogSearchParams = Record<string, string | string[] | undefined>;

export function paginateProducts<T>(products: readonly T[], page: string | string[] | undefined) {
  const totalProducts = products.length;
  const totalPages = Math.ceil(totalProducts / PRODUCTS_PER_PAGE);
  const requested = typeof page === "string" && /^[1-9]\d*$/.test(page)
    ? Number(page)
    : 1;
  const validPage = Number.isSafeInteger(requested) ? requested : 1;
  const currentPage = Math.min(validPage, Math.max(totalPages, 1));
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const endIndex = Math.min(startIndex + PRODUCTS_PER_PAGE, totalProducts);

  return {
    products: products.slice(startIndex, endIndex),
    totalProducts,
    totalPages,
    currentPage,
    startIndex,
    endIndex,
  };
}
