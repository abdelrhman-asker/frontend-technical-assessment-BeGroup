"use client";

import { ImageIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface ProductGalleryProps {
  images: string[];
  thumbnail: string;
  title: string;
}

function isSupportedImage(source: string): boolean {
  try {
    const url = new URL(source);
    return url.protocol === "https:" && url.hostname === "cdn.dummyjson.com" &&
      url.port === "" && url.pathname.startsWith("/product-images/") && url.search === "" && url.hash === "";
  } catch {
    return false;
  }
}

export function ProductGallery({ images, thumbnail, title }: ProductGalleryProps) {
  const candidates = [...new Set(images.map((source) => source.trim()).filter(isSupportedImage))];
  const fallback = isSupportedImage(thumbnail.trim()) ? thumbnail.trim() : undefined;
  const [selected, setSelected] = useState(candidates[0]);
  const [failed, setFailed] = useState<string[]>([]);
  const available = candidates.filter((source) => !failed.includes(source));
  const current = (available.includes(selected) ? selected : available[0])
    ?? (fallback && !failed.includes(fallback) ? fallback : undefined);

  function markFailed(source: string) {
    setFailed((previous) => previous.includes(source) ? previous : [...previous, source]);
  }

  return (
    <section aria-label="Product images" className={`grid min-w-0 gap-3 ${available.length > 1 ? "lg:grid-cols-[5rem_minmax(0,1fr)]" : ""}`}>
      <div className="relative aspect-square min-w-0 overflow-hidden rounded-card bg-surface lg:order-2">
        {current ? (
          <Image key={current} fill src={current} alt={title} sizes="(max-width: 767px) calc(100vw - 2rem), 50vw" loading="eager" onError={() => markFailed(current)} className="object-contain p-6" />
        ) : (
          <div role="img" aria-label={`${title} image unavailable`} className="flex size-full flex-col items-center justify-center gap-3 text-muted-foreground">
            <ImageIcon aria-hidden="true" size={36} />
            <span>Image unavailable</span>
          </div>
        )}
      </div>
      {available.length > 1 ? (
        <div aria-label="Choose product image" className="flex min-w-0 flex-wrap gap-3 lg:order-1 lg:flex-col">
          {available.map((source, index) => (
            <button key={source} type="button" aria-label={`Show image ${index + 1} of ${title}`} aria-pressed={current === source} onClick={() => setSelected(source)} className={`relative size-20 shrink-0 overflow-hidden rounded-card border-2 bg-surface ${current === source ? "border-foreground" : "border-transparent hover:border-border"}`}>
              <Image fill src={source} alt="" sizes="80px" onError={() => markFailed(source)} className="object-contain p-2" />
            </button>
          ))}
        </div>
      ) : null}
    </section>
  );
}
