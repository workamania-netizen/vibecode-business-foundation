"use client";

import { createContext, useContext, useReducer, useEffect, type ReactNode } from "react";
import type { Product } from "@/data/products";

// =============================================================================
// Types
// =============================================================================

export interface CartItem {
  slug: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  isHydrated: boolean;
}

type CartAction =
  | { type: "ADD_ITEM"; product: Product; quantity?: number }
  | { type: "REMOVE_ITEM"; slug: string }
  | { type: "UPDATE_QUANTITY"; slug: string; quantity: number }
  | { type: "CLEAR_CART" }
  | { type: "HYDRATE"; items: CartItem[] };

interface CartContextValue extends CartState {
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (slug: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  clearCart: () => void;
}

// =============================================================================
// Reducer
// =============================================================================

function computeDerived(items: CartItem[]) {
  return {
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  };
}

function cartReducer(state: CartState, action: CartAction): CartState {
  let newItems: CartItem[];

  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find((i) => i.slug === action.product.slug);
      const qty = action.quantity ?? 1;
      if (existing) {
        newItems = state.items.map((i) =>
          i.slug === action.product.slug
            ? { ...i, quantity: i.quantity + qty }
            : i
        );
      } else {
        newItems = [
          ...state.items,
          {
            slug: action.product.slug,
            name: action.product.name,
            price: action.product.price,
            image: action.product.image,
            quantity: qty,
          },
        ];
      }
      return { ...state, items: newItems, ...computeDerived(newItems) };
    }

    case "REMOVE_ITEM":
      newItems = state.items.filter((i) => i.slug !== action.slug);
      return { ...state, items: newItems, ...computeDerived(newItems) };

    case "UPDATE_QUANTITY":
      if (action.quantity <= 0) {
        newItems = state.items.filter((i) => i.slug !== action.slug);
      } else {
        newItems = state.items.map((i) =>
          i.slug === action.slug ? { ...i, quantity: action.quantity } : i
        );
      }
      return { ...state, items: newItems, ...computeDerived(newItems) };

    case "CLEAR_CART":
      return { items: [], itemCount: 0, subtotal: 0, isHydrated: true };

    case "HYDRATE":
      return {
        items: action.items,
        ...computeDerived(action.items),
        isHydrated: true,
      };

    default:
      return state;
  }
}

// =============================================================================
// Context & Provider
// =============================================================================

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "martinsburg-honey-cart";

const initialState: CartState = {
  items: [],
  itemCount: 0,
  subtotal: 0,
  isHydrated: false,
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const items: CartItem[] = JSON.parse(stored);
        if (Array.isArray(items)) {
          dispatch({ type: "HYDRATE", items });
          return;
        }
      }
    } catch {
      // Invalid data in localStorage — start fresh
    }
    dispatch({ type: "HYDRATE", items: [] });
  }, []);

  // Persist to localStorage on change (after hydration)
  useEffect(() => {
    if (state.isHydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    }
  }, [state.items, state.isHydrated]);

  const value: CartContextValue = {
    ...state,
    addItem: (product, quantity) =>
      dispatch({ type: "ADD_ITEM", product, quantity }),
    removeItem: (slug) => dispatch({ type: "REMOVE_ITEM", slug }),
    updateQuantity: (slug, quantity) =>
      dispatch({ type: "UPDATE_QUANTITY", slug, quantity }),
    clearCart: () => dispatch({ type: "CLEAR_CART" }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// =============================================================================
// Hook
// =============================================================================

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
