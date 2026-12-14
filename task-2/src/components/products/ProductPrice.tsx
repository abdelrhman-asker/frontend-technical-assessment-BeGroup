import {
  calculateDiscountedPrice,
  formatUsd,
  isValidDiscountPercentage,
} from "@/lib/utils/price";

import { DiscountBadge } from "./DiscountBadge";

export interface ProductPriceProps {
  price: number;
  discountPercentage: number;
}

export function ProductPrice({
  price,
  discountPercentage,
}: ProductPriceProps) {
  const hasDiscount = isValidDiscountPercentage(discountPercentage);
  const effectivePrice = calculateDiscountedPrice(price, discountPercentage);

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 tabular-nums">
      <span className="max-w-full break-words text-component-heading text-foreground">
        {formatUsd(effectivePrice)}
      </span>
      {hasDiscount ? (
        <>
          <span className="max-w-full break-words text-product-title text-muted-foreground line-through decoration-2">
            {formatUsd(price)}
          </span>
          <DiscountBadge discountPercentage={discountPercentage} />
        </>
      ) : null}
    </div>
  );
}
