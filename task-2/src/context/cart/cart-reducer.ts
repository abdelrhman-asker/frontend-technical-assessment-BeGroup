import type { CartAction, CartState } from "@/types/cart";
import { cartTotals, isCartProduct, isCartQuantity, normalizeCartItems, toCartProduct } from "@/lib/utils/cart";

export const initialCartState: CartState = { items: [], isHydrated: false };

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "HYDRATE_CART":
      return { items: normalizeCartItems(action.items), isHydrated: true };
    case "ADD_ITEM": {
      if (!state.isHydrated || !isCartProduct(action.product) || action.product.stock === 0 || !isCartQuantity(action.quantity)) return state;
      const existing = state.items.find((item) => item.id === action.product.id);
      // A new addition refreshes the saved snapshot using the latest viewed API data.
      const item = {
        ...toCartProduct(action.product),
        quantity: Math.min(action.product.stock, (existing?.quantity ?? 0) + action.quantity),
      };
      const items = existing
        ? state.items.map((entry) => entry.id === item.id ? item : entry)
        : [...state.items, item];
      return cartTotals(items).isSafe ? { ...state, items } : state;
    }
    case "UPDATE_QUANTITY": {
      if (!state.isHydrated || !isCartQuantity(action.quantity)) return state;
      const items = state.items.map((item) => item.id === action.id
        ? { ...item, quantity: Math.min(item.stock, action.quantity) }
        : item);
      return cartTotals(items).isSafe ? { ...state, items } : state;
    }
    case "REMOVE_ITEM":
      return { ...state, items: state.items.filter((item) => item.id !== action.id) };
    case "CLEAR_CART":
      return { ...state, items: [] };
    default:
      return state;
  }
}
