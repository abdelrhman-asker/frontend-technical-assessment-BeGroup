"use client";

import { useEffect, useSyncExternalStore, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type Patch = Record<string, string>;
type Navigate = (url: string, replace: boolean, scroll: boolean) => void;
const listeners = new Set<() => void>();
const timers = new Map<string, ReturnType<typeof setTimeout>>();
const drafts = new Map<string, Patch>();
const sentQueries = new Set<string>();
let target: URLSearchParams | null = null;
let snapshot: string | null = null;
let observedLocation: string | undefined;

function apply(params: URLSearchParams, patch: Patch) {
  for (const [key, value] of Object.entries(patch)) {
    params.delete(key);
    if (value.trim() && !(key === "sort" && value === "default")) params.set(key, value);
  }
}

function publish() {
  const params = new URLSearchParams(target ?? window.location.search);
  for (const patch of drafts.values()) apply(params, patch);
  snapshot = params.toString();
  listeners.forEach((listener) => listener());
}

function cancel(group: string) {
  clearTimeout(timers.get(group));
  timers.delete(group);
  drafts.delete(group);
}

export function cancelCatalogDraft(group: string) {
  cancel(group);
  publish();
}

function discard() {
  for (const group of timers.keys()) cancel(group);
  drafts.clear();
  sentQueries.clear();
  target = null;
  snapshot = null;
  listeners.forEach((listener) => listener());
}

function flush(group: string, navigate: Navigate, replace: boolean, scroll: boolean) {
  const patch = drafts.get(group);
  if (!patch) return;
  if (group === "search" && patch.q !== undefined) patch.q = patch.q.trim();
  cancel(group);
  target = new URLSearchParams(target ?? window.location.search);
  apply(target, patch);
  target.delete("page");
  const query = target.toString();
  sentQueries.add(query);
  publish();
  navigate(`/${query ? `?${query}` : ""}${scroll ? "#products" : ""}`, replace, scroll);
}

/** Shared, temporary URL drafts keep independent search/price timers from losing each other's updates. */
export function useCatalogNavigation() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const committed = useSearchParams().toString();
  const pathname = usePathname();
  const optimistic = useSyncExternalStore(
    (listener) => { listeners.add(listener); return () => { listeners.delete(listener); }; },
    () => snapshot,
    () => null,
  );

  useEffect(() => {
    const location = `${pathname}?${committed}`;
    if (observedLocation === location) return;
    observedLocation = location;
    if (target && sentQueries.has(committed)) {
      if (target.toString() === committed) {
        target = null;
        sentQueries.clear();
        publish();
      }
    } else {
      discard();
    }
  }, [committed, pathname]);

  useEffect(() => {
    const onLink = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest("a[href]")) discard();
    };
    window.addEventListener("popstate", discard);
    document.addEventListener("click", onLink, true);
    return () => {
      window.removeEventListener("popstate", discard);
      document.removeEventListener("click", onLink, true);
    };
  }, []);

  const navigate: Navigate = (url, replace, scroll) => {
    startTransition(() => {
      if (replace) router.replace(url, { scroll });
      else router.push(url, { scroll });
    });
  };

  function update(group: string, patch: Patch, delay = 0, scroll = false) {
    clearTimeout(timers.get(group));
    drafts.set(group, { ...drafts.get(group), ...patch });
    publish();
    if (delay) timers.set(group, setTimeout(() => flush(group, navigate, true, false), delay));
    else flush(group, navigate, false, scroll);
  }

  function reset() {
    discard();
    target = new URLSearchParams();
    sentQueries.add("");
    publish();
    navigate("/", false, false);
  }

  function navigateToProduct(id: number) {
    discard();
    startTransition(() => router.push(`/products/${id}`));
  }

  return {
    params: new URLSearchParams(optimistic ?? committed),
    update,
    reset,
    pending,
    navigateToProduct,
  };
}
