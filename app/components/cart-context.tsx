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
  onRemove: (index: number) => void;
};

export const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({children}: {
  children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  function onAdd(newItems: CartItem[]) {
    setCart((currentCart) => [...currentCart, ...newItems]);
  }

  function onRemove(index: number) {
   setCart((currentCart) => currentCart.filter((item, i) => i !== index));
  } 

// TODO: Edit with customs

  return (
    <CartContext.Provider value={{ cart, onAdd, onRemove }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const contextCart = useContext(CartContext);

  if (!contextCart) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return contextCart;
}
