import { createContext, useContext, useState, useMemo } from "react";
import React from 'react';
import { initialProducts } from '../data/product'

import { ToastContainer, toast, Bounce } from 'react-toastify';

const CartContext = createContext();

export const CartProvider = (props) => {
    const [cart, setCart] = useState([]);
    const products = initialProducts;

    // Add to Cart function
    const addToCart = (product) => {
        toast.success('Item Added To Cart', {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.id === product.id);
            if (existingItem) {
                return prevCart.map((item) =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            } else {
                return [...prevCart, { ...product, quantity: 1 }];
            }
        });
    };

    // Remove from Cart function
    const removeFromCart = (id, removeAll = false) => {
        toast.success('Item Remove From Cart', {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
        setCart((prev) => {
            if (removeAll) {
                return prev.filter((item) => item.id !== id);
            }

            // ➖ quantity कम करो
            return prev
                .map((item) =>
                    item.id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter((item) => item.quantity > 0);
        });
    };

    // Clear Cart
    const clearCart = () => setCart([]);

    // Cart Count
    const cartCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart]);

    // Cart Total
    const cartTotal = useMemo(() => cart.reduce((total, item) => total + item.price * item.quantity, 0), [cart]);

    return (
        <>
            <CartContext.Provider value={{ products, cart, addToCart, clearCart, removeFromCart, cartTotal, cartCount }}>
                {props.children}
            </CartContext.Provider>

        </>
    )
};

export const useCart = () => useContext(CartContext);


