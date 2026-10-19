"use client";

import { useState } from "react";
import { usePerfMode } from "@/context/PerformanceContext";

const PerfOverlay = () => {
  const { events } = usePerfMode();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-50 text-xs">
      {open ? (
        <div className="w-80 max-h-64 overflow-y-auto rounded-xl bg-primary text-background p-3">
          <div className="flex justify-between items-center mb-2">
            <span className="font-bold">Event log</span>
            <button onClick={() => setOpen(false)} className="opacity-60 hover:opacity-100">
              ✕
            </button>
          </div>
          {events.length === 0 && <p className="opacity-50">No events yet</p>}
          {events.map((e) => (
            <div key={e.id} className="flex gap-2 py-0.5 opacity-90">
              <span className="opacity-50">{e.timestamp}</span>
              <span>{e.message}</span>
            </div>
          ))}
        </div>
      ) : (
        <button onClick={() => setOpen(true)}
          className="rounded-full bg-primary text-background px-4 py-2 shadow-lg hover:bg-accent-two hover:text-primary transition-colors">
          ● Perf log
        </button>
      )}
    </div>
  );
}

export default PerfOverlay;