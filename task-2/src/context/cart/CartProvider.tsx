"use client";

import { createContext, useContext, useEffect, useMemo, useReducer, useRef } from "react";
import type { ReactNode } from "react";
import { toast, Toaster } from "sonner";

import { cartTotals, isCartProduct, isCartQuantity } from "@/lib/utils/cart";
import type { CartAction, CartProduct, CartState } from "@/types/cart";

import { cartReducer, initialCartState } from "./cart-reducer";
import { readCart, writeCart } from "./cart-storage";

interface CartContextValue extends CartState {
  itemCount: number;
  subtotal: number;
  discountTotal: number;
  total: number;
  addItem: (product: CartProduct, quantity?: number) => boolean;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number | ((current: number) => number)) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialCartState);
  const latest = useRef(initialCartState);
  const storageAvailable = useRef(true);
  const totals = useMemo(() => cartTotals(state.items), [state.items]);

  useEffect(() => {
    const restored = readCart();
    storageAvailable.current = restored.storageAvailable;
    const action: CartAction = { type: "HYDRATE_CART", items: restored.items };
    latest.current = cartReducer(initialCartState, action);
    dispatch(action);
    if (!restored.storageAvailable) toast.warning("Cart storage is unavailable. Your cart will remain available during this visit.");
  }, []);

  useEffect(() => {
    if (!state.isHydrated || !storageAvailable.current) return;
    if (!writeCart(state.items)) {
      storageAvailable.current = false;
      toast.warning("Your cart could not be saved. It is still available during this visit.");
    }
  }, [state.items, state.isHydrated]);

  // Advance the same pure reducer immediately so rapid events use the latest queued state.
  function commit(action: CartAction) {
    const next = cartReducer(latest.current, action);
    latest.current = next;
    dispatch(action);
    return next;
  }

  function addItem(product: CartProduct, quantity = 1): boolean {
    if (!latest.current.isHydrated) return false;
    if (!isCartProduct(product) || !isCartQuantity(quantity)) {
      toast.error("This product or quantity could not be added.");
      return false;
    }
    if (product.stock === 0) {
      toast.error("This product is out of stock.");
      return false;
    }
    const previous = latest.current.items.find((item) => item.id === product.id);
    const previousState = latest.current;
    const next = commit({ type: "ADD_ITEM", product, quantity });
    if (next === previousState) {
      toast.error("This quantity could not be added safely.");
      return false;
    }
    const updated = next.items.find((item) => item.id === product.id);
    const added = (updated?.quantity ?? 0) - (previous?.quantity ?? 0);
    if (previous && (previous.price !== product.price || previous.discountPercentage !== product.discountPercentage || previous.stock !== product.stock)) {
      toast.info("Your cart now reflects the latest viewed price and stock for this product.");
    }
    if (added > 0) toast.success(`${product.title} added to your cart.`);
    if (added < quantity) toast.warning("Maximum available stock reached.");
    return added > 0;
  }

  function removeItem(id: number) {
    const item = latest.current.items.find((entry) => entry.id === id);
    if (!item) return;
    commit({ type: "REMOVE_ITEM", id });
    toast.success(`${item.title} removed from your cart.`);
  }

  function updateQuantity(id: number, value: number | ((current: number) => number)) {
    const item = latest.current.items.find((entry) => entry.id === id);
    if (!item) return;
    // Resolve relative updates against queued state, including rapid clicks before a render.
    const quantity = typeof value === "function" ? value(item.quantity) : value;
    if (!isCartQuantity(quantity)) {
      toast.error("Choose a valid whole-number quantity.");
      return;
    }
    const previousState = latest.current;
    const next = commit({ type: "UPDATE_QUANTITY", id, quantity });
    if (next === previousState) {
      toast.error("This quantity could not be updated safely.");
      return;
    }
    if (quantity > item.stock) toast.warning("Maximum available stock reached.");
  }

  function clearCart() {
    commit({ type: "CLEAR_CART" });
  }

  return (
    <CartContext.Provider value={{ ...state, ...totals, addItem, removeItem, updateQuantity, clearCart }}>
      {children}
      <Toaster position="bottom-right" theme="light" closeButton />
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider.");
  return context;
}
