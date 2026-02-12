import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // Page refresh ayinappudu storage nundi data lakkuntunnam
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("pet_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Cart lo emi change ayina ventane storage lo save chesthunnam
  useEffect(() => {
    localStorage.setItem("pet_cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => {
      const isItemInCart = prev.find((item) => item.id === product.id);
      if (isItemInCart) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      ).filter((item) => item.quantity > 0)
    );
  };

  // Payment success ayyaka cart clear cheyadaniki idi use avthundi
  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("pet_cart");
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);