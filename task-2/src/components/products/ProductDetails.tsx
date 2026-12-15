import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { categoryLabel } from "@/lib/utils/product-filters";
import type { Product } from "@/types/product";
import { toCartProduct } from "@/lib/utils/cart";

import { ProductGallery } from "./ProductGallery";
import { ProductPrice } from "./ProductPrice";
import { ProductPurchaseControls } from "./ProductPurchaseControls";
import { RatingStars } from "./RatingStars";

export function ProductDetails({ product }: { product: Product }) {
  return (
    <div className="container-page py-6 sm:py-8">
      <nav aria-label="Breadcrumb" className="mb-6 text-secondary text-muted-foreground">
        <ol className="flex min-w-0 flex-wrap items-center gap-2">
          <li><Link href="/" prefetch={false} className="hover:text-foreground">Home</Link></li>
          <li aria-hidden="true"><ChevronRight size={16} /></li>
          <li>
            <Link href={`/?category=${encodeURIComponent(product.category)}#products`} prefetch={false} className="hover:text-foreground">
              {categoryLabel(product.category)}
            </Link>
          </li>
          <li aria-hidden="true"><ChevronRight size={16} /></li>
          <li aria-current="page" className="min-w-0 break-words text-foreground">{product.title}</li>
        </ol>
      </nav>
      <div className="grid items-start gap-8 md:grid-cols-2 lg:gap-10">
        <ProductGallery key={product.id} images={product.images} thumbnail={product.thumbnail} title={product.title} />
        <section aria-labelledby="product-title" className="min-w-0">
          <h1 id="product-title" className="break-words font-display text-page-heading text-foreground">{product.title}</h1>
          <div className="mt-4"><RatingStars rating={product.rating} /></div>
          <div className="mt-4"><ProductPrice price={product.price} discountPercentage={product.discountPercentage} /></div>
          <p className="mt-5 break-words text-body text-muted-foreground">{product.description}</p>
          {product.brand?.trim() ? <p className="mt-4 text-secondary text-muted-foreground">Brand: {product.brand}</p> : null}
          <div className="mt-6 border-t border-border py-6">
            <p className="font-medium">{product.stock > 0 ? `In stock · ${product.stock} available` : "Out of stock"}</p>
          </div>
          <ProductPurchaseControls key={product.id} product={toCartProduct(product)} />
        </section>
      </div>
    </div>
  );
}
