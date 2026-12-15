import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

import { CartContent } from "@/components/cart/CartContent";

export const metadata: Metadata = { title: "Your Cart | SHOP.CO" };

export default function CartPage() {
  return (
    <div className="container-page py-6 sm:py-8">
      <nav aria-label="Breadcrumb" className="mb-6 text-secondary text-muted-foreground">
        <ol className="flex items-center gap-2">
          <li><Link href="/" prefetch={false} className="hover:text-foreground">Home</Link></li>
          <li aria-hidden="true"><ChevronRight size={16} /></li>
          <li aria-current="page" className="text-foreground">Cart</li>
        </ol>
      </nav>
      <h1 className="font-display text-page-heading">YOUR CART</h1>
      <CartContent />
    </div>
  );
}
