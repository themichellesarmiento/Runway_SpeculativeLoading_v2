"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";

type CartContextType = {
  cartCount: number;
  refreshCart: () => Promise<void>;
  optimisticAdd: (qty?: number) => void;
  optimisticRemove: (qty?: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cartCount, setCartCount] = useState<number>(0);

  const refreshCart = useCallback(async () => {
    try {
      const res = await fetch("/api/cart", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.items)) {
        const total = data.items.reduce(
          (sum: number, item: { quantity?: number }) => sum + (item.quantity ?? 1),
          0
        );
        setCartCount(total);
      } else {
        setCartCount(0);
      }
    } catch {
      // Ignore network errors on passive sync
    }
  }, []);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const optimisticAdd = useCallback((qty = 1) => {
    setCartCount((prev) => prev + qty);
  }, []);

  const optimisticRemove = useCallback((qty = 1) => {
    setCartCount((prev) => Math.max(0, prev - qty));
  }, []);

  const clearCart = useCallback(() => {
    setCartCount(0);
  }, []);

  return (
    <CartContext.Provider
      value={{ cartCount, refreshCart, optimisticAdd, optimisticRemove, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
