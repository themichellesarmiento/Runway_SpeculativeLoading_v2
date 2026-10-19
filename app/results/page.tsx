"use client";

import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, } from "recharts";

type Summary = {
  description: string;
  perfModeOn: boolean;
  averageDuration: number;
  sampleCount: number;
};

export default function ResultsPage() {
  const [summary, setSummary] = useState<Summary[]>([]);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
  fetch("/api/perf-runs")
    .then((res) => {
      if (!res.ok) throw new Error("Failed to load results");
      return res.json();
    })
    .then((data) => setSummary(data.summary))
    .catch(() => setSummary([]))
    .finally(() => setLoading(false));
}, []);

  const scenarios = Array.from(new Set(summary.map((s) => s.description)));

  const chartData = scenarios.map((scenario) => {
    const on = summary.find((s) => s.description === scenario && s.perfModeOn);
    const off = summary.find((s) => s.description === scenario && !s.perfModeOn);
    return {
      scenario,
      "Perf mode on": on ? Math.round(on.averageDuration) : 0,
      "Perf mode off": off ? Math.round(off.averageDuration) : 0,
    };
  });

  if (loading) return <p className="text-primary/50">Loading results…</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Results</h1>
      <p className="text-primary/50 mb-8">
        Average perceived latency across all recorded runs, grouped by scenario.
      </p>

      <div className="bg-accent-one rounded-2xl p-6 mb-8" style={{ height: 320 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#10 0C08" strokeOpacity={0.1} />
            <XAxis dataKey="scenario" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} label={{ value: "ms", angle: -90, position: "insideLeft" }} />
            <Tooltip />
            <Bar dataKey="Perf mode on" fill="#E9D66B" radius={[6, 6, 0, 0]} />
            <Bar dataKey="Perf mode off" fill="#100C08" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-primary/50 border-b border-primary/10">
            <th className="py-2 font-medium">Scenario</th>
            <th className="py-2 font-medium">Perf mode</th>
            <th className="py-2 font-medium">Avg latency</th>
            <th className="py-2 font-medium">Samples</th>
          </tr>
        </thead>
        <tbody>
          {summary
            .sort((a, b) => a.description.localeCompare(b.description))
            .map((row) => (
              <tr key={`${row.description}-${row.perfModeOn}`} className="border-b border-primary/5">
                <td className="py-2">{row.description}</td>
                <td className="py-2">{row.perfModeOn ? "On" : "Off"}</td>
                <td className="py-2 font-medium">{row.averageDuration.toFixed(0)}ms</td>
                <td className="py-2 text-primary/50">{row.sampleCount}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}