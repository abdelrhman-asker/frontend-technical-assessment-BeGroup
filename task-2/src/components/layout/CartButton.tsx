import { ShoppingCart } from "lucide-react";

export function CartButton() {
  return (
    <button
      type="button"
      disabled
      aria-label="Shopping cart (coming soon)"
      className="flex size-11 items-center justify-center rounded-full text-foreground enabled:hover:bg-surface disabled:text-muted-foreground disabled:opacity-60"
    >
      <ShoppingCart aria-hidden="true" size={21} strokeWidth={1.75} />
    </button>
  );
}
