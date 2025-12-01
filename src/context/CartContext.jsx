import { createContext, useContext, useState } from "react";
import React from 'react'
const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]); 

  const addToCart = (item, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((x) => x.item_id === item.item_id);

      if (existing) {
        return prev.map((x) =>
          x.item_id === item.item_id
            ? { ...x, quantity: x.quantity + quantity }
            : x
        );
      }

      return [...prev, { ...item, quantity }];
    });
  };

  const removeFromCart = (item_id) => {
    setCart((prev) => prev.filter((x) => x.item_id !== item_id));
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce(
    (sum, item) => sum + (item.price - item.discount) * item.quantity,
    0
  );

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
