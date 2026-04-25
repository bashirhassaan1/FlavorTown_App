"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { CartItem, MenuItem } from "@/types";

type CartStoreState = {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addItem: (item: MenuItem) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
};

const calculateTotals = (items: CartItem[]) => ({
  totalItems: items.reduce((acc, item) => acc + item.quantity, 0),
  totalPrice: Number(items.reduce((acc, item) => acc + item.quantity * item.price, 0).toFixed(2)),
});

const withTotals = (items: CartItem[]) => ({ items, ...calculateTotals(items) });

export const useCartStore = create<CartStoreState>()(
  persist(
    (set, get) => ({
      ...withTotals([]),
      addItem: (item) => {
        const existing = get().items.find((cartItem) => cartItem.id === item.id);
        const items = existing
          ? get().items.map((cartItem) =>
              cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem,
            )
          : [...get().items, { ...item, quantity: 1 }];
        set(withTotals(items));
      },
      removeItem: (itemId) => {
        set(withTotals(get().items.filter((item) => item.id !== itemId)));
      },
      updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          set(withTotals(get().items.filter((item) => item.id !== itemId)));
          return;
        }
        const items = get().items.map((item) => (item.id === itemId ? { ...item, quantity } : item));
        set(withTotals(items));
      },
      clearCart: () => set(withTotals([])),
    }),
    {
      name: "food-ordering-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        const totals = calculateTotals(state.items);
        state.totalItems = totals.totalItems;
        state.totalPrice = totals.totalPrice;
      },
    },
  ),
);
