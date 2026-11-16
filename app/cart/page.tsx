"use client";

import { useEffect, useState, useTransition, useOptimistic } from "react";
import Link from "next/link";
import { type CartItemWithProduct } from "@/types/models";
import SpeculationRulesInjector from "@/components/SpeculativeLoading/SpeculationRulesInjector";
import { usePerfMode } from "@/context/PerformanceContext";
import { markStart, markEnd, saveRun } from "@/lib/perfMetrics";
import { useCart } from "@/context/CartContext";

type OptimisticAction = {
  type: 'remove';
  itemId: string
}

export default function Cart() {
  const [items, setItems] = useState<CartItemWithProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [, startTransition] = useTransition();
  const { perfModeOn, logEvent } = usePerfMode();
  const { optimisticRemove, refreshCart } = useCart()

  const [optimisticItems, applyOptimistic] = useOptimistic(
    items,
    (state, action: OptimisticAction) => {
      switch (action.type) {
        case "remove":
          return state
            .map((item) =>
              item.id === action.itemId
                ? { ...item, quantity: item.quantity - 1 }
                : item
            )
            .filter((item) => item.quantity > 0);
        default:
          return state;
      }
    }
  );

  async function loadCart() {
    setLoading(true);
    const res = await fetch("/api/cart");
    const data = await res.json();
    setItems(data.items || []);
    setLoading(false);
  }

  useEffect(() => {
    loadCart();
  }, []);

  async function handleRemove(itemId: string) {
    markStart('remove-from-cart')
    startTransition(async () => {
      if (perfModeOn) {
        applyOptimistic({ type: "remove", itemId });
        optimisticRemove(1)
        logEvent(`Optimistic update: item removed from cart`);

        const result = markEnd("remove-from-cart");
        if (result) {
          logEvent(`Perceived latency: ${result.duration.toFixed(0)}ms`);
          saveRun('remove-from-cart', true, result.duration)
        }
      }

      try {
        const res = await fetch(`/api/cart/${itemId}`, { method: "DELETE" });
        if (!res.ok) throw new Error("Request failed");

        logEvent("Confirmed: removal synced with server");
      } catch {
        logEvent("ROLLED BACK: server rejected the removal");
        saveRun('remove-from-cart', true, 0, 'rolled-back')
      } finally {
        await loadCart();
        await refreshCart();

        if (!perfModeOn) {
          /** perf mode OFF: no optimistic update happened, so the item
           only actually disappears once loadCart() finishes refetching and
          that's the real moment feedback appears **/
          const result = markEnd("remove-from-cart");
          if (result) {
            logEvent(`Perceived latency: ${result.duration.toFixed(0)}ms`);
            saveRun('remove-from-cart', false, result.duration)
          }
        }
      }
    });
  }

  const total = optimisticItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  if (loading) return <p className="text-primary/50">Loading cart…</p>;

  if (optimisticItems.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-primary/50 mb-4">Your cart is empty.</p>
        <Link href="/products" className="underline font-medium">
          Go find something
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Your cart</h1>

      {optimisticItems.length > 0 && (
        <SpeculationRulesInjector urls={["/checkout"]} />
      )}

      <div className="flex flex-col gap-4 mb-8">
        {optimisticItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-accent-one rounded-2xl p-4">
            <div>
              <p className="font-bold">{item.product.name}</p>
              <p className="text-sm text-primary/50">
                Qty {item.quantity} · {item.product.price} SEK each
              </p>
            </div>
            <button
              onClick={() => handleRemove(item.id)}
              className="text-sm font-medium text-primary/50 hover:text-accent-three transition-colors">
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-primary/10 pt-6">
        <span className="text-lg font-bold">Total: {total.toFixed(2)} SEK </span>
        <a
          href="/checkout"
          className="rounded-full bg-primary text-background font-semibold px-6 py-3 hover:bg-accent-two hover:text-primary transition-colors">
          Checkout
        </a>
      </div>

      {perfModeOn && optimisticItems.length > 0 && (
        <div className="text-sm px-2 py-1 rounded-full bg-accent-three text-primary font-bold w-25 mt-2">
          prerendering
        </div>
      )}
    </div>
  );
}