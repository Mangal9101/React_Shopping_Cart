import React, { createContext, useContext, useState, useMemo } from "react";
import { initialProducts } from "../data/product";
import { toast, Bounce } from "react-toastify";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const products = initialProducts;

  // 🔥 Toast helper (duplicate code हटाया)
  const showToast = (msg) => {
    toast.success(msg, {
      position: "top-right",
      autoClose: 1500,
      theme: "dark",
      transition: Bounce,
    });
  };

  // ✅ Add to Cart
  const addToCart = (product) => {
    showToast("Item added to cart");

    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // ✅ Remove / Decrease / Delete
  const removeFromCart = (id, removeAll = false) => {
    showToast(removeAll ? "Item removed" : "Item decreased");

    setCart((prev) => {
      if (removeAll) {
        return prev.filter((item) => item.id !== id);
      }

      return prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);
    });
  };

  // ✅ Clear Cart
  const clearCart = () => {
    showToast("Cart cleared");
    setCart([]);
  };

  // ✅ Derived values (optimized)
  const cartCount = useMemo(
    () => cart.reduce((t, item) => t + item.quantity, 0),
    [cart]
  );

  const cartTotal = useMemo(
    () => cart.reduce((t, item) => t + item.price * item.quantity, 0),
    [cart]
  );

  return (
    <CartContext.Provider
      value={{
        products,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// ✅ Custom Hook
export const useCart = () => useContext(CartContext);