"use client";

import { Search, X } from "lucide-react";
import Image from "next/image";
import { Suspense, useEffect, useId, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";

import { useProductSearchIndex } from "@/components/products/ProductSearchIndex";
import { cancelCatalogDraft, useCatalogNavigation } from "@/lib/catalog-navigation";
import { formatUsd } from "@/lib/utils/price";

type SearchBarProps = Readonly<{ compact?: boolean }>;

function SearchForm({ compact = false }: SearchBarProps) {
  const { params, update, pending, navigateToProduct } = useCatalogNavigation();
  const query = params.get("q") ?? "";
  const products = useProductSearchIndex();
  const [debounced, setDebounced] = useState("");
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(-1);
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(query.trim()), 400);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => () => cancelCatalogDraft("search"), []);
  useEffect(() => {
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) {
        setFocused(false);
        setActive(-1);
      }
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);

  const needle = debounced.toLocaleLowerCase("en-US");
  const suggestions = needle.length < 2 ? [] : products.filter((product) =>
    [product.title, product.brand ?? "", product.category].some((value) =>
      value.toLocaleLowerCase("en-US").includes(needle),
    ),
  ).sort((a, b) =>
    Number(b.title.toLocaleLowerCase("en-US").includes(needle)) -
    Number(a.title.toLocaleLowerCase("en-US").includes(needle)) || a.id - b.id,
  ).slice(0, 5);
  const open = focused && debounced === query.trim() && suggestions.length > 0;
  const highlighted = open && active >= 0 && active < suggestions.length ? active : -1;

  function select(value: string) {
    update("search", { q: value.trim() }, 0, true);
    setFocused(false);
    setActive(-1);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (highlighted >= 0) selectProduct(suggestions[highlighted].id);
    else select(query);
  }

  function selectProduct(id: number) {
    navigateToProduct(id);
    setFocused(false);
    setActive(-1);
    const details = root.current?.closest("details");
    if (details) details.open = false;
  }

  function keyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      setFocused(false);
      setActive(-1);
    }
    if (suggestions.length > 0 && debounced === query.trim() && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      event.preventDefault();
      setFocused(true);
      setActive((index) => event.key === "ArrowDown"
        ? (index + 1) % suggestions.length
        : (index <= 0 ? suggestions.length : index) - 1);
    }
  }

  const form = (
    <div
      ref={root}
      className="relative w-full"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          input.current?.focus();
          setFocused(false);
          setActive(-1);
        }
      }}
    >
      <form role="search" onSubmit={submit} className="relative w-full">
        <Search aria-hidden="true" size={20} strokeWidth={1.75} className="pointer-events-none absolute left-4 top-4 text-muted-foreground" />
        <label>
          <span className="sr-only">Search for products</span>
          <input
            ref={input}
            name="q"
            type="text"
            inputMode="search"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={open ? listId : undefined}
            aria-activedescendant={highlighted >= 0 ? `${listId}-${highlighted}` : undefined}
            value={query}
            onFocus={() => setFocused(true)}
            onBlur={(event) => {
              if (!root.current?.contains(event.relatedTarget)) setFocused(false);
            }}
            onKeyDown={keyDown}
            onChange={(event) => {
              setFocused(true);
              setActive(-1);
              update("search", { q: event.target.value }, 400);
            }}
            autoComplete="off"
            placeholder="Search for products..."
            className="h-12 w-full rounded-control bg-surface py-3 pl-12 pr-12 text-body text-foreground placeholder:text-muted-foreground"
          />
        </label>
        {query ? (
          <button type="button" aria-label="Clear search" onClick={() => { update("search", { q: "" }); input.current?.focus(); }} className="absolute inset-y-0 right-1 flex w-11 items-center justify-center rounded-full text-muted-foreground hover:text-foreground">
            <X aria-hidden="true" size={18} />
          </button>
        ) : null}
      </form>
      <span role="status" className="sr-only">{pending ? "Updating search results" : ""}</span>
      {open ? (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-lg border border-border bg-background shadow-subtle">
          <ul id={listId} role="listbox" aria-label="Product suggestions">
            {suggestions.map((product, index) => (
              <li
                key={product.id}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={highlighted === index}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => selectProduct(product.id)}
                className={`flex min-h-16 cursor-pointer items-center gap-3 px-3 py-2 hover:bg-surface ${highlighted === index ? "bg-surface" : ""}`}
              >
                {product.thumbnail ? <Image src={product.thumbnail} alt="" width={44} height={44} className="size-11 shrink-0 object-contain" /> : null}
                <span className="min-w-0">
                  <span className="block break-words text-secondary font-medium">{product.title}</span>
                  <span className="text-secondary text-muted-foreground">{formatUsd(product.price)}</span>
                </span>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => select(query)} onPointerDown={(event) => event.preventDefault()} className="min-h-11 w-full border-t border-border px-4 text-secondary font-medium hover:bg-surface">
            View All Results
          </button>
        </div>
      ) : null}
    </div>
  );

  if (!compact) return form;
  return (
    <details>
      <summary aria-label="Open or close product search" className="flex size-11 cursor-pointer list-none items-center justify-center rounded-full hover:bg-surface [&::-webkit-details-marker]:hidden">
        <Search aria-hidden="true" size={20} strokeWidth={1.75} />
      </summary>
      <div className="absolute left-0 right-0 top-full border-b border-border bg-background px-4 py-3">{form}</div>
    </details>
  );
}

export function SearchBar(props: SearchBarProps) {
  return (
    <Suspense fallback={<div className={props.compact ? "size-11" : "h-12 w-full rounded-control bg-surface"} />}>
      <SearchForm {...props} />
    </Suspense>
  );
}
