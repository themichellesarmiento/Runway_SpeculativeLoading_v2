"use client";

import { createContext, useCallback, useContext, useState, useEffect, useRef } from "react";

type PerfEvent = {
  id: string;
  message: string;
  timestamp: string
};

type PerfModeContextValue = {
  perfModeOn: boolean;
  togglePerfMode: () => void;
  events: PerfEvent[];
  logEvent: (message: string) => void;
  mounted: boolean
};

const PerfModeContext = createContext<PerfModeContextValue | null>(null);

export const PerfModeProvider = ({ children }: { children: React.ReactNode }) => {
  const [perfModeOn, setPerfModeOn] = useState(true);
  const [events, setEvents] = useState<PerfEvent[]>([]);
  const [mounted, setMounted] = useState(false);
  const lastLoggedRef = useRef<{ message: string; time: number } | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("perfModeOn");
    if (stored !== null) {
      setPerfModeOn(stored === "true");
    }
    setMounted(true);
  }, []);

  const logEvent = useCallback((message: string) => {
    const now = Date.now();
    const last = lastLoggedRef.current;
    if (last && last.message === message && now - last.time < 100) return;
    lastLoggedRef.current = { message, time: now };

    setEvents((prev) =>
      [
        { id: crypto.randomUUID(), message, timestamp: new Date().toLocaleTimeString() },
        ...prev,
      ].slice(0, 20)
    );
  }, []);

  const togglePerfMode = useCallback(() => {
    setPerfModeOn((prev) => {
      const next = !prev;
      localStorage.setItem("perfModeOn", String(next));
      logEvent(next ? "Performance mode enabled" : "Performance mode disabled");
      return next;
    });
  }, [logEvent]);

  return (
    <PerfModeContext.Provider value={{ perfModeOn, togglePerfMode, events, logEvent, mounted }}>
      {children}
    </PerfModeContext.Provider>
  );
}

export const usePerfMode = () => {
  const ctx = useContext(PerfModeContext);
  if (!ctx) throw new Error("usePerfMode must be used within PerfModeProvider");
  return ctx;
}