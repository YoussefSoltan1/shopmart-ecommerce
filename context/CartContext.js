"use client";

import { createContext, useState, useEffect } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

export const CartContext = createContext();

export default function CartProvider({ children }) {
  const [cart, setCart] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    getCart();
  }, []);

  const getCart = async () => {
    try {
      const { data } = await api.get("/cart");
      setCart(data.data);
      setCartCount(data.numOfCartItems);
    } catch (error) {
      setCart({ products: [], totalCartPrice: 0 });
      setCartCount(0);
    }
  };

  const addToCart = async (productId) => {
    try {
      const { data } = await api.post("/cart", { productId });
      setCartCount(data.numOfCartItems);
      toast.success("Product added to cart");
      getCart();
    } catch (error) {
      toast.error("Error adding product");
    }
  };

  const removeItem = async (productId) => {
    try {
      const { data } = await api.delete(`/cart/${productId}`);
      setCart(data.data);
      setCartCount(data.numOfCartItems);
      toast.success("Item removed");
    } catch (error) {
      toast.error("Error removing item");
    }
  };

  const updateQuantity = async (productId, count) => {
    try {
      const { data } = await api.put(`/cart/${productId}`, { count });
      setCart(data.data);
      setCartCount(data.numOfCartItems);
    } catch (error) {
      toast.error("Error updating quantity");
    }
  };

  const clearCart = async () => {
    try {
      await api.delete("/cart");

      setCart({
        products: [],
        totalCartPrice: 0,
      });

      setCartCount(0);

      toast.success("Cart cleared");
    } catch (error) {
      toast.error("Error clearing cart");
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        addToCart,
        removeItem,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}