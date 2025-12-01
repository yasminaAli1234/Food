import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product, quantity) => {
    setCart(prev => {
      const existing = prev.find(item => item.item_id === product.item_id);
      if (existing) {
        return prev.map(item =>
          item.item_id === product.item_id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // هنا بنضيف كل بيانات المنتج + quantity
        return [...prev, { ...product, quantity }];
      }
    });
  };

  const removeFromCart = (item_id) => {
    setCart(prev => prev.filter(item => item.item_id !== item_id));
  };

  const updateCartQty = (id, type) => {
    setCart(prev =>
      prev.map(item =>
        item.item_id === id
          ? { ...item, quantity: type === "inc" ? item.quantity + 1 : Math.max(1, item.quantity - 1) }
          : item
      )
    );
  };

  const clearCart = () => setCart([]); 

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateCartQty, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
