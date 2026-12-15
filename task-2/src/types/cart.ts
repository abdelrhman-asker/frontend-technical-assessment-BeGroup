import type { Product } from "./product";

export type CartProduct = Pick<Product, "id" | "title" | "thumbnail" | "price" | "discountPercentage" | "stock">;

export interface CartItem extends CartProduct {
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  isHydrated: boolean;
}

export type CartAction =
  | { type: "ADD_ITEM"; product: CartProduct; quantity: number }
  | { type: "REMOVE_ITEM"; id: number }
  | { type: "UPDATE_QUANTITY"; id: number; quantity: number }
  | { type: "HYDRATE_CART"; items: unknown }
  | { type: "CLEAR_CART" };
