import Link from "next/link";

import { CartButton } from "./CartButton";
import { Logo } from "./Logo";
import { MobileNavigation } from "./MobileNavigation";
import { SearchBar } from "./SearchBar";

export function Header() {
  return (
    <header className="relative z-40 border-b border-border bg-background">
      <div className="container-page flex min-h-18 items-center gap-2 py-3 sm:gap-4 lg:min-h-20 lg:gap-6 lg:py-4">
        <MobileNavigation />
        <Logo />

        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul>
            <li>
              <Link
                href="/"
                className="inline-flex min-h-11 items-center rounded-md px-2 font-medium text-foreground hover:text-muted-foreground"
              >
                Home
              </Link>
            </li>
          </ul>
        </nav>

        <div className="hidden min-w-0 flex-1 lg:block">
          <SearchBar />
        </div>

        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          <div className="lg:hidden">
            <SearchBar compact />
          </div>
          <CartButton />
        </div>
      </div>
    </header>
  );
}
