import { isValidDiscountPercentage } from "@/lib/utils/price";

export interface DiscountBadgeProps {
  discountPercentage: number;
}

const PERCENTAGE_FORMATTER = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function DiscountBadge({
  discountPercentage,
}: DiscountBadgeProps) {
  if (!isValidDiscountPercentage(discountPercentage)) {
    return null;
  }

  return (
    <span className="inline-flex min-h-7 shrink-0 items-center rounded-control bg-discount-surface px-3 text-label font-medium text-discount-foreground">
      -{PERCENTAGE_FORMATTER.format(discountPercentage)}%
    </span>
  );
}
