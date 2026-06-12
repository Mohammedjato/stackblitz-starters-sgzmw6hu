"use client";

import { create } from "zustand";
import { Dish } from "../app/data/dishes";

export type CartItem = {
  dish: Dish;
  quantity: number;
  orderNote: string;
};

interface CartState {
  cartItems: CartItem[];
  isPaymentModalOpen: boolean;
  orderType: "dine-in" | "to-go" | "delivery";
  setOrderType: (type: "dine-in" | "to-go" | "delivery") => void;
  setPaymentModalOpen: (open: boolean) => void;
  addToCart: (dish: Dish) => void;
  removeFromCart: (dishId: string) => void;
  updateQuantity: (dishId: string, quantity: number) => void;
  updateNote: (dishId: string, note: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  cartItems: [],
  isPaymentModalOpen: false,
  orderType: "dine-in",

  setOrderType: (type) => set({ orderType: type }),
  setPaymentModalOpen: (open) => set({ isPaymentModalOpen: open }),

  addToCart: (dish) =>
    set((state) => {
      const existingItem = state.cartItems.find((item) => item.dish.id === dish.id);
      if (existingItem) {
        return {
          cartItems: state.cartItems.map((item) =>
            item.dish.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        };
      }
      return { cartItems: [...state.cartItems, { dish, quantity: 1, orderNote: "" }] };
    }),

  removeFromCart: (dishId) =>
    set((state) => ({
      cartItems: state.cartItems.filter((item) => item.dish.id !== dishId),
    })),

  updateQuantity: (dishId, quantity) =>
    set((state) => ({
      cartItems: state.cartItems.map((item) =>
        item.dish.id === dishId ? { ...item, quantity: Math.max(1, quantity) } : item
      ),
    })),

  updateNote: (dishId, note) =>
    set((state) => ({
      cartItems: state.cartItems.map((item) =>
        item.dish.id === dishId ? { ...item, orderNote: note } : item
      ),
    })),

  clearCart: () => set({ cartItems: [], isPaymentModalOpen: false }),
}));