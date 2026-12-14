"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const MOBILE_NAVIGATION_ID = "mobile-navigation";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") {
        return;
      }

      event.preventDefault();
      setIsOpen(false);
      toggleButtonRef.current?.focus();
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleButtonRef}
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls={MOBILE_NAVIGATION_ID}
        onClick={() => setIsOpen((currentState) => !currentState)}
        className="flex size-11 items-center justify-center rounded-full text-foreground hover:bg-surface"
      >
        {isOpen ? (
          <X aria-hidden="true" size={22} strokeWidth={1.75} />
        ) : (
          <Menu aria-hidden="true" size={22} strokeWidth={1.75} />
        )}
      </button>

      <nav
        id={MOBILE_NAVIGATION_ID}
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
        className={`absolute left-0 right-0 top-full border-b border-border bg-background shadow-subtle transition-[opacity,transform,visibility] duration-200 motion-reduce:transition-none ${
          isOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <ul className="container-page py-3">
          <li>
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="flex min-h-11 items-center rounded-md px-3 font-medium text-foreground hover:bg-surface"
            >
              Home
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
