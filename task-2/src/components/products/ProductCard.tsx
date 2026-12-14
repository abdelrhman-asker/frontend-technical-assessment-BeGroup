import type { Product } from "@/types/product";

import { AddToCartButton } from "./AddToCartButton";
import { ProductImage } from "./ProductImage";
import { ProductPrice } from "./ProductPrice";
import { RatingStars } from "./RatingStars";

export interface ProductCardProps {
  product: Product;
  eagerImage?: boolean;
}

export function ProductCard({
  product,
  eagerImage = false,
}: ProductCardProps) {
  return (
    <article className="flex h-full min-w-0 flex-col">
      <ProductImage
        src={product.thumbnail}
        alt={product.title}
        eager={eagerImage}
      />

      <div className="flex flex-1 flex-col pt-4">
        <h2
          title={product.title}
          className="line-clamp-2 min-h-[3.5rem] text-product-title text-foreground"
        >
          {product.title}
        </h2>

        <div className="mt-1.5">
          <RatingStars rating={product.rating} />
        </div>

        <div className="mt-2">
          <ProductPrice
            price={product.price}
            discountPercentage={product.discountPercentage}
          />
        </div>

        <div className="mt-auto pt-4">
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}
