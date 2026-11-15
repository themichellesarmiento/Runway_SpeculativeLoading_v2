"use client";

import { useState } from "react";
import { usePerfMode } from "@/context/PerformanceContext";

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
    <div className="fixed bottom-6 right-6 z-50 font-sans">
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
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 bg-primary text-accent-two rounded-full h-12 px-5 text-sm font-semibold border-2 border-accent-two shadow-[0_8px_24px_rgba(16,12,8,0.3)] hover:bg-accent-two hover:text-primary transition-all duration-200 cursor-pointer group">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            className="group-hover:scale-110 transition-transform">
            <path d="M3 12h4l3-8 4 16 3-8h4" />
          </svg>
          <span>Perf Log</span>
          {events.length > 0 && (
            <span className="ml-1 px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-accent-three text-primary leading-none">
              {events.length}
            </span>
          )}
        </button>
      )}
    </div>
  );
};

export default PerfOverlay;
