import "server-only";

import { cache } from "react";
import { connection } from "next/server";

import { getProductById } from "@/lib/api/products";

/** Shared by the page and metadata for one render; fetch retains its five-minute Data Cache. */
export const getProduct = cache(async (rawId: string) => {
  if (!/^[1-9]\d*$/.test(rawId)) return null;
  const id = Number(rawId);
  if (!Number.isSafeInteger(id)) return null;
  await connection();
  return getProductById(id);
});
