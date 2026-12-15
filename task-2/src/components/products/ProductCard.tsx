import type { Product } from "@/types/product";
import Link from "next/link";
import { toCartProduct } from "@/lib/utils/cart";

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
      <Link href={`/products/${product.id}`} prefetch={false} aria-label={`View ${product.title}`} className="block rounded-card">
        <ProductImage
          src={product.thumbnail}
          alt={product.title}
          eager={eagerImage}
          sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, (max-width: 1239px) 25vw, 280px"
        />
      </Link>

      <div className="flex flex-1 flex-col pt-4">
        <h3
          title={product.title}
          className="line-clamp-2 min-h-12 break-words text-body font-bold text-foreground sm:min-h-[3.5rem] sm:text-product-title"
        >
          <Link href={`/products/${product.id}`} prefetch={false} className="rounded-sm hover:text-muted-foreground">{product.title}</Link>
        </h3>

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
          <AddToCartButton product={toCartProduct(product)} />
        </div>
      </div>
    </article>
  );
}
