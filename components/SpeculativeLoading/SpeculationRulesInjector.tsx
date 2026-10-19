"use client";

import { useEffect } from "react";
import buildSpeculationRules from "@/lib/speculationRules";
import { usePerfMode } from "@/context/PerformanceContext";

const SpeculationRulesInjector = ({ urls }: { urls: string[] }) => {
  const { perfModeOn, logEvent, mounted } = usePerfMode();

  useEffect(() => {
    if (!mounted || !perfModeOn || urls.length === 0) return;
    if (!HTMLScriptElement.supports?.("speculationrules")) return;

    const script = document.createElement("script");
    script.type = "speculationrules";
    script.textContent = buildSpeculationRules(urls);
    document.head.appendChild(script);
    logEvent(`Prerendering ${urls.join(',')}`);

    return () => {
      document.head.removeChild(script);
    };
  }, [mounted, perfModeOn, urls.join(',')]);

  return null;
}

export default SpeculationRulesInjector;