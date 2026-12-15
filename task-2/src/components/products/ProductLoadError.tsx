"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { Button } from "@/components/ui/Button";

interface ProductLoadErrorProps {
  heading?: string;
  rateLimited?: boolean;
  retryAfterSeconds?: number;
  retry?: () => void;
}

export function ProductLoadError({
  heading = "Products are temporarily unavailable",
  rateLimited = false,
  retryAfterSeconds,
  retry,
}: ProductLoadErrorProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function handleRetry() {
    startTransition(() => {
      if (retry) retry();
      else router.refresh();
    });
  }

  return (
    <section aria-labelledby="product-error-heading" className="container-page py-16 text-center">
      <div role="alert">
        <h1 id="product-error-heading" className="font-display text-section-heading">
          {heading}
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
          {rateLimited
            ? "The product service is receiving too many requests. Please wait before trying again."
            : "We couldn’t load the products. Please try again later."}
        </p>
        {retryAfterSeconds !== undefined ? (
          <p className="mt-2 text-secondary text-muted-foreground">
            The service requested a wait of {retryAfterSeconds} seconds when this page loaded.
          </p>
        ) : null}
      </div>
      <Button className="mt-6" onClick={handleRetry} loading={pending} loadingLabel="Trying again">
        Try again
      </Button>
    </section>
  );
}
