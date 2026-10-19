"use client";

import { usePerfMode } from "@/context/PerformanceContext";

const PerfModeToggle = () => {
  const { perfModeOn, togglePerfMode } = usePerfMode();

  return (
    <label className="flex items-center gap-2 text-lg font-medium cursor-pointer select-none">
      <span className="hidden md:inline-block">Perf mode</span>
      <button role="switch" aria-checked={perfModeOn}
        onClick={togglePerfMode} className={`w-9 h-5 rounded-full relative transition-colors ${perfModeOn ? "bg-accent-three" : "bg-primary/20"}`}>
        <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-primary transition-transform ${perfModeOn ? "translate-x-4" : "translate-x-0"
          }`} />
      </button>
    </label>
  );
}

export default PerfModeToggle;