const USD_FORMATTER = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const CURRENCY_PRECISION = 100;

export function roundCurrency(value: number): number {
  if (!Number.isFinite(value)) {
    throw new RangeError("Currency values must be finite numbers.");
  }

  return Math.round((value + Number.EPSILON) * CURRENCY_PRECISION) /
    CURRENCY_PRECISION;
}

export function formatUsd(value: number): string {
  return USD_FORMATTER.format(roundCurrency(value));
}

export function isValidDiscountPercentage(value: number): boolean {
  return Number.isFinite(value) && value > 0 && value <= 100;
}

/**
 * DummyJSON prices are treated as base prices and discountPercentage as the
 * single percentage reduction. Callers should persist and reuse this result
 * rather than applying the discount to an already-discounted price.
 */
export function calculateDiscountedPrice(
  basePrice: number,
  discountPercentage: number,
): number {
  const roundedBasePrice = roundCurrency(basePrice);

  if (!isValidDiscountPercentage(discountPercentage)) {
    return roundedBasePrice;
  }

  return roundCurrency(
    roundedBasePrice * (1 - discountPercentage / CURRENCY_PRECISION),
  );
}
