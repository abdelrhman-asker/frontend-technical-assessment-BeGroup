import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="/"
      aria-label="SHOP.CO home"
      className="shrink-0 font-display text-section-heading leading-none tracking-[-0.03em] text-foreground"
    >
      SHOP.CO
    </Link>
  );
}
