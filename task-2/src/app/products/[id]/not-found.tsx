import Link from "next/link";

import { buttonStyles } from "@/components/ui/Button";

export default function ProductNotFound() {
  return (
    <section className="container-page py-16 text-center">
      <h1 className="font-display text-page-heading">Product Not Found</h1>
      <p className="mx-auto mt-4 max-w-lg text-muted-foreground">We couldn’t find that product. Explore the catalog to find something else.</p>
      <Link href="/#products" prefetch={false} className={buttonStyles({ className: "mt-6" })}>Back to Products</Link>
    </section>
  );
}
