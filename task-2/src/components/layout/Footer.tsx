import Link from "next/link";

import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-page py-10 sm:py-12">
        <div className="grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(10rem,1fr)] md:gap-16">
          <div className="max-w-md">
            <Logo />
            <p className="mt-5 text-secondary text-muted-foreground">
              Discover useful products across everyday categories, all in one
              simple online store.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-label uppercase tracking-[0.12em] text-foreground">
              Quick links
            </h2>
            <ul className="mt-4">
              <li>
                <Link
                  href="/"
                  className="inline-flex min-h-11 items-center text-secondary text-muted-foreground hover:text-foreground"
                >
                  Home
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-secondary text-muted-foreground sm:mt-12">
          <p>© {new Date().getFullYear()} SHOP.CO. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
