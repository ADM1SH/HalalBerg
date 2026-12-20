"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { usePolling } from "@/lib/usePolling";
import type { OptimizationRequest, OptimizationResult, Quote } from "@/lib/types";
import { Panel } from "@/components/ui/Panel";
import { EfficientFrontierChart } from "./EfficientFrontierChart";

export function OptimizationPanel() {
  const { data: quotes } = usePolling<Quote[]>(
    (signal) => api.quotes(signal) as Promise<Quote[]>,
    30000
  );
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [result, setResult] = useState<OptimizationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const toggle = (symbol: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(symbol)) next.delete(symbol);
      else next.add(symbol);
      return next;
    });
  };

  const optimize = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.efficientFrontier<OptimizationRequest, OptimizationResult>({
        symbols: Array.from(selected),
      });
      setResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Optimization failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid h-full grid-cols-1 gap-2 p-2 md:grid-cols-3">
      <Panel title="Universe (cvxpy)">
        <ul className="p-2 text-small">
          {(quotes ?? [])
            .filter((q) => q.is_shariah_compliant)
            .map((q) => (
              <li key={q.symbol}>
                <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded px-2 hover:bg-raised">
                  <input
                    type="checkbox"
                    checked={selected.has(q.symbol)}
                    onChange={() => toggle(q.symbol)}
                    className="h-4 w-4 accent-ink"
                  />
                  <span className="font-mono font-medium text-ink">{q.symbol}</span>
                  <span className="text-graphite">{q.name}</span>
                </label>
              </li>
            ))}
        </ul>
        <div className="p-2">
          <button
            onClick={optimize}
            disabled={loading || selected.size < 2}
            className="adm-press min-h-11 rounded border-[1.5px] border-ink bg-ink px-5 text-small font-semibold text-on-primary disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Optimizing..." : "Compute Efficient Frontier"}
          </button>
          {selected.size < 2 && (
            <p className="mt-2 text-label text-graphite">
              Select at least 2 symbols
            </p>
          )}
        </div>
      </Panel>

      <Panel title="Efficient Frontier" className="md:col-span-2">
        {error && <p className="p-3 text-small text-red-text">{error}</p>}
        {!error && !result && (
          <p className="p-3 text-small text-graphite">
            Select holdings and compute the frontier.
          </p>
        )}
        {result && (
          <div className="p-3">
            <EfficientFrontierChart
              frontier={result.frontier}
              maxSharpe={result.max_sharpe}
              minVariance={result.min_variance}
            />
            <div className="mt-2 grid grid-cols-2 gap-3 text-small">
              <WeightsCard title="Max Sharpe" point={result.max_sharpe} marker="square" />
              <WeightsCard title="Min Variance" point={result.min_variance} marker="circle" />
            </div>
          </div>
        )}
      </Panel>
    </div>
  );
}

function WeightsCard({
  title,
  point,
  marker,
}: {
  title: string;
  point: OptimizationResult["max_sharpe"];
  marker: "circle" | "square";
}) {
  return (
    <div className="rounded border border-line bg-paper p-3">
      <p className="flex items-center gap-2 font-semibold text-ink">
        {/* Same colour and shape as the point on the chart. */}
        <span
          aria-hidden="true"
          className={`adm-shape ${marker === "circle" ? "adm-shape-circle text-chart-5" : "text-chart-2"}`}
        />
        {title}
      </p>
      <p className="tabular text-graphite">
        Risk {point.risk.toFixed(3)} · Return {point.expected_return.toFixed(3)}
      </p>
      <ul className="mt-1 space-y-0.5">
        {Object.entries(point.weights).map(([symbol, weight]) => (
          <li key={symbol} className="tabular flex justify-between text-ink">
            <span>{symbol}</span>
            <span>{(weight * 100).toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
