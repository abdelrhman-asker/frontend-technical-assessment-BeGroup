import { ImageIcon } from "lucide-react";
import Image from "next/image";
import type { ImageProps } from "next/image";

type ProductImageSource = ImageProps["src"] | null | undefined;

export interface ProductImageProps {
  src: ProductImageSource;
  alt: string;
  eager?: boolean;
  sizes?: string;
}

const DEFAULT_SIZES =
  "(max-width: 639px) calc(100vw - 2rem), (max-width: 1023px) 50vw, 25vw";

export function ProductImage({
  src,
  alt,
  eager = false,
  sizes = DEFAULT_SIZES,
}: ProductImageProps) {
  const imageSource =
    typeof src === "string" ? (src.trim().length > 0 ? src : null) : (src ?? null);

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-card bg-surface">
      {imageSource ? (
        <Image
          fill
          src={imageSource}
          alt={alt}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          className="object-contain p-6"
        />
      ) : (
        <div
          role="img"
          aria-label={`${alt || "Product"} image unavailable`}
          className="flex size-full flex-col items-center justify-center gap-2 text-muted-foreground"
        >
          <ImageIcon aria-hidden="true" size={32} strokeWidth={1.5} />
          <span className="text-secondary">Image unavailable</span>
        </div>
      )}
    </div>
  );
}
