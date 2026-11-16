"use client";

import { usePerfMode } from "@/context/PerformanceContext";
import { useState, useOptimistic, useTransition } from "react";
import { markStart, markEnd, saveRun } from "@/lib/perfMetrics";
import { useCart } from "@/context/CartContext";

type Status = "idle" | "added" | "error";

const AddToCartButton = ({ productId }: { productId: string }) => {
  const [status, setStatus] = useState<Status>("idle");
  const [optimisticStatus, setOptimisticStatus] = useOptimistic(status, (current, next: Status) => next);
  const [isPending, startTransition] = useTransition();
  const { perfModeOn, logEvent } = usePerfMode();
  const {optimisticAdd, refreshCart} = useCart()

  function handleAdd() {
    markStart('add-to-cart')
    startTransition(async () => {
      if (perfModeOn) {
        setOptimisticStatus('added') //SHOWN instantly, before server confirms anything
        optimisticAdd(1)
        logEvent('Optimistic update: item added to cart')

        // FEEDBACK is visible essentially the instant this line ran —
        // measuring right here captures that near-zero perceived latency
        const result = markEnd("add-to-cart");
        if (result) {
          logEvent(`Perceived latency: ${result.duration.toFixed(0)}ms`);
          saveRun('add-to-cart', true, result.duration)
        }
      }

      try {
        const res = await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId, quantity: 1 }),
        });
        if (!res.ok) throw new Error("Request failed");

        setStatus('added') //real state agreed with the optimistic guess , cx added item to the cart
        await refreshCart();

        if (!perfModeOn) {
          // perf mode OFF: the button only updates once the real
          // response comes back, so THIS is the moment feedback appears
          const result = markEnd("add-to-cart");
          if (result) {
            logEvent(`Perceived latency: ${result.duration.toFixed(0)}ms`);
            saveRun('add-to-cart', false, result.duration)
          }
        } else {
          logEvent("Confirmed: cart synced with server");
        }
        setTimeout(() => setStatus('idle'), 1500);
      } catch {
        setStatus("error"); // real state disagreed — optimisticStatus reverts to this automatically
        if (perfModeOn) {
          logEvent('ROLLED BACK: server rejected the update')
          saveRun('add-to-cart', true, 0, 'rolled-back')
        }
        await refreshCart();
        setTimeout(() => setStatus("idle"), 2000);
      }
    })
  }

  const displayStatus = perfModeOn ? optimisticStatus : status;

  return (
    <button onClick={handleAdd} disabled={isPending} className="w-full rounded-full bg-primary text-background font-semibold py-3 transition-colors hover:bg-accent-two hover:text-primary disabled:opacity-50">
      {displayStatus === "idle" && "Add to cart"}
      {displayStatus === "added" && "Added ✓"}
      {displayStatus === "error" && "Could not add. Try again"}
    </button>
  );
}

export default AddToCartButton