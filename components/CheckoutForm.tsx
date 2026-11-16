'use client'

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { getNavigationTiming, saveRun } from "@/lib/perfMetrics";
import { usePerfMode } from "@/context/PerformanceContext";
import { useCart } from "@/context/CartContext";

export default function Checkout() {
  const [status, setStatus] = useState<"idle" | "processing">("idle");
  const router = useRouter();
  const { perfModeOn, mounted, logEvent } = usePerfMode();
  const hasLoggedTiming = useRef(false);
  const [error, setError] = useState<string | null>(null);
  const { clearCart } = useCart();

  useEffect(() => {
    if (!mounted || hasLoggedTiming.current) return;

    function readTiming() {
      if (hasLoggedTiming.current) return;
      const timing = getNavigationTiming();
      if (!timing) return;
      hasLoggedTiming.current = true;
      logEvent(
        `Checkout loaded — TTFB: ${timing.timeToFirstByte.toFixed(0)}ms (${timing.wasPrerendered ? "served from prerender" : "fresh navigation"})`
      );
      saveRun("checkout-navigation", perfModeOn, timing.timeToFirstByte);
    }

    const doc = document as Document & { prerendering?: boolean };
    if (doc.prerendering) {
      document.addEventListener("prerenderingchange", readTiming, { once: true });
      return () => document.removeEventListener("prerenderingchange", readTiming);
    }
    if (document.readyState === "complete") {
      readTiming();
      return;
    }
    window.addEventListener("load", readTiming);
    return () => window.removeEventListener("load", readTiming);
  }, [mounted, perfModeOn, logEvent]);

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    setStatus("processing");
    setError(null);
    if (perfModeOn) logEvent("Processing checkout — deliberately not optimistic");

    try {
      const res = await fetch("/api/checkout", { method: "POST" });
      if (!res.ok) throw new Error(`Checkout failed (${res.status})`);
      const order = await res.json();
      if (!order?.id) throw new Error("No order id returned");
      clearCart();
      router.push(`/orders/${order.id}`);
    } catch (err) {
      logEvent(`Checkout failed: ${err instanceof Error ? err.message : "unknown error"}`);
      setError("Something went wrong placing your order. Please try again.");
      setStatus("idle");
    }
  }


  return (
    <form onSubmit={handleCheckout} className="flex flex-col gap-4">
      <input type="text"
        placeholder="Full name"
        required
        className="rounded-xl bg-accent-one px-4 py-3 outline-none focus:ring-2 focus:ring-accent-two" />
      <input type="text"
        placeholder="Shipping address"
        required
        className="rounded-xl bg-accent-one px-4 py-3 outline-none focus:ring-2 focus:ring-accent-two" />
      <input type="text"
        placeholder="Card number"
        required
        className="rounded-xl bg-accent-one px-4 py-3 outline-none focus:ring-2 focus:ring-accent-two" />
      <p className="text-xs text-primary/40 -mt-2">
        This is a demo so no real payment is processed, and this action is deliberately not instant.
      </p>
      {error && <p className="text-sm">{error}</p>}
      <button
        type="submit"
        disabled={status === "processing"}
        className="rounded-full bg-primary text-background font-semibold py-3 mt-2 disabled:opacity-50">
        {status === "idle" ? "Place order" : "Processing payment…"}
      </button>
    </form>
  );
}