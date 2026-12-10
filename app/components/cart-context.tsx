"use client";

import { createContext, useContext, useState } from "react";

export type CartItem = {
  name: string;
  cost: number;
  count: number;
  size?: string;
};

type CartContextType = {
  cart: CartItem[];
  onAdd: (newItems: CartItem[]) => void;
};

export const CartContext = createContext<CartContextType | undefined>(
  undefined
);

export function CartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [cart, setCart] = useState<CartItem[]>([]);

  function onAdd(newItems: CartItem[]) {
    setCart((currentCart) => [...currentCart, ...newItems]);
  }

  return (
    <CartContext.Provider value={{ cart, onAdd }}>
      {children}
    </CartContext.Provider>
  );
}

// Custom hook to access the cart context
export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}
