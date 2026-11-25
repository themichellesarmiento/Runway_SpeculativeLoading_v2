"use client";

import { useState } from "react";
import { usePerfMode } from "@/context/PerformanceContext";
import Link from "next/link";

const PerfOverlay = () => {
  const { events, perfModeOn } = usePerfMode();
  const [open, setOpen] = useState(false);

  const getBadgeColor = (msg: string) => {
    if (msg.toLowerCase().includes("prerender")) return "text-accent-two border-accent-two/40 bg-accent-two/10";
    if (msg.toLowerCase().includes("optimistic")) return "text-accent-three border-accent-three/40 bg-accent-three/10";
    if (msg.toLowerCase().includes("rolled back")) return "text-red-400 border-red-400/40 bg-red-400/10";
    if (msg.toLowerCase().includes("latency")) return "text-emerald-400 border-emerald-400/40 bg-emerald-400/10";
    return "text-background/70 border-background/20 bg-background/5";
  };

  return (
    <div className="fixed bottom-4 md:bottom-6 right-6 z-50 font-sans">
      {open ? (
        <div className="w-88 sm:w-96 max-h-96 flex flex-col rounded-2xl bg-primary text-background border-2 border-accent-two shadow-[0_12px_36px_rgba(16,12,8,0.45)] overflow-hidden animate-in fade-in zoom-in-95 duration-150">
          <div className="flex items-center justify-between px-4 py-3 bg-primary border-b border-background/15">
            <div className="flex items-center gap-2">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-accent-two">
                <path d="M3 12h4l3-8 4 16 3-8h4" />
              </svg>
              <span className="text-[12px] font-bold tracking-wider uppercase text-accent-two">Telemetry Log</span>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${perfModeOn ? "bg-accent-three/20 text-accent-three" : "bg-background/20 text-background/60"}`}>
                {perfModeOn ? "Speculation ON" : "Speculation OFF"}
              </span>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="w-6 h-6 rounded-full flex items-center justify-center text-background/60 hover:text-background hover:bg-background/10 transition-colors text-xs"
              aria-label="Close telemetry log">
              ✕
            </button>
          </div>
          <div className="p-3 overflow-y-auto space-y-2 text-xs divide-y divide-background/10">
            {events.length === 0 ? (
              <p className="p-4 text-center text-background/40 italic">
                No telemetry events yet. Hover products or click around to trigger speculation and latency tracking.
              </p>
            ) : (
              events.map((e) => (
                <div key={e.id} className="pt-2 first:pt-0 flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-background/40">{e.timestamp}</span>
                    <span className={`text-[9px] uppercase tracking-wider font-semibold px-1.5 py-0.2 rounded border ${getBadgeColor(e.message)}`}>
                      {e.message.split(":")[0]?.slice(0, 18) || "Event"}
                    </span>
                  </div>
                  <p className="text-[11px] leading-snug text-background/90 font-medium">
                    {e.message}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
       <div className="flex items-center rounded-full bg-primary text-background shadow-xl border border-primary/20 overflow-hidden font-medium">
          <button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2 hover:bg-background/10 transition-colors"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                perfModeOn ? "bg-accent-two animate-pulse" : "bg-background/40"
              }`}
            />
            <span>Perf Log</span>
            {events.length > 0 && (
              <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-background/20 text-[10px]">
                {events.length}
              </span>
            )}
          </button>
          <div className="h-4 w-px bg-background/20" />
          <Link
            href="/results"
            className="px-3.5 py-2 text-accent-two font-semibold hover:bg-background/10 transition-colors flex items-center gap-1"
          >
            <span>Results</span>
            <span className="text-[11px]">↗</span>
          </Link>
        </div>

      )}
    </div>
  );
};

export default PerfOverlay;
