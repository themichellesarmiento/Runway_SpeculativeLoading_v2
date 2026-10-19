/*built-in browser API, Performance obj */
type MetricResult = {
  name: string;
  duration: number;
};

interface PerformanceNavigationTimingWithActivation extends PerformanceNavigationTiming {
  activationStart: number;
}

export const markStart = (name: string) => {
  performance.mark(`${name}-start`);
}

export const markEnd = (name: string): MetricResult | null => {
  const startMarkName = `${name}-start`;
  const endMarkName = `${name}-end`;

  if (performance.getEntriesByName(startMarkName).length === 0) {
    return null;
  }

  performance.mark(endMarkName);
  performance.measure(name, startMarkName, endMarkName);

  const [measurement] = performance.getEntriesByName(name, "measure"); //PerformanceEntry.entryType
  const duration = measurement?.duration ?? 0; //PerformanceMeasure

  // CLEAN up so repeated interactions do not pile up entries forever
  performance.clearMarks(startMarkName);
  performance.clearMarks(endMarkName);
  performance.clearMeasures(name);

  return { name, duration };
}

export const getNavigationTiming = () => {
  const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTimingWithActivation[];
  if (!entry) return null;
  const activationStart = entry.activationStart ?? 0;

  return {
    //prerendered page should show something close to zero perceived wait even though the underlying route still has your artificial 800ms delay, because the whole page (including that delay) already happened in the hidden background tab before cx even clicked.
     timeToFirstByte: Math.max(entry.responseStart - activationStart, 0), // how long between the browser asking the server for the page and the first byte of the response coming back. A good proxy for server/network responsiveness, separate from anything client-side.

    domContentLoaded: entry.domContentLoadedEventEnd - entry.startTime, //how long until the browser finished parsing the HTML into a DOM (not yet waiting on images or stylesheets), from the very start of navigation.
    loadComplete: entry.loadEventEnd - entry.startTime, //how long until the entire page, including all subresources (images, scripts, stylesheets), finished loading.
    wasPrerendered: activationStart > 0, // 
  };
}

export async function saveRun(
  description: string,
  perfModeOn: boolean,
  duration: number,
  outcome: "success" | "rolled-back" = "success"
) {
  try {
    await fetch("/api/perf-runs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description, perfModeOn, duration, outcome }),
    });
  } catch {
    console.warn(`Failed to save perf run: ${description}`);
  }
}
