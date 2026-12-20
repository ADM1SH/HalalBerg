"use client";

import { api } from "@/lib/api";
import { usePolling } from "@/lib/usePolling";
import type { Quote, ShariahAssessment } from "@/lib/types";
import { Panel } from "@/components/ui/Panel";
import { PriceChange } from "@/components/ui/PriceChange";
import { StatCell } from "@/components/ui/StatCell";
import { StatusShape } from "@/components/ui/StatusBadge";
import { TradingViewChart } from "@/components/stock/TradingViewChart";

const STATUS_STYLE: Record<ShariahAssessment["status"], string> = {
  compliant: "text-green",
  questionable: "text-yellow-text",
  non_compliant: "text-red-text",
};

export function StockDetail({ symbol }: { symbol: string }) {
  const quote = usePolling<Quote>(
    (signal) => api.quote(symbol, signal) as Promise<Quote>,
    5000
  );
  const assessment = usePolling<ShariahAssessment>(
    (signal) => api.shariahAssessment(symbol, signal) as Promise<ShariahAssessment>,
    30000
  );

  if (quote.error) {
    return (
      <div className="flex h-full items-center justify-center text-small text-red-text">
        {quote.error}
      </div>
    );
  }

  const q = quote.data;
  const a = assessment.data;

  return (
    <div className="grid h-full grid-cols-1 gap-2 p-2 md:grid-cols-3">
      <Panel title={q ? `${q.symbol} — ${q.name}` : symbol} className="adm-ticks h-56 md:col-span-2">
        {q && (
          <div className="p-4">
            <p className="tabular text-h1 font-medium text-ink">
              {q.price.toFixed(2)}
            </p>
            <PriceChange change={q.change} changePercent={q.change_percent} />
            <div className="mt-4 grid grid-cols-3 gap-3 text-small">
              <StatCell label="Sector" value={q.sector} />
              <StatCell label="Volume" value={q.volume.toLocaleString()} />
              <StatCell
                label="Market Cap"
                value={`$${(q.market_cap / 1_000_000_000).toFixed(1)}B`}
              />
            </div>
          </div>
        )}
      </Panel>

      <Panel title="Shariah Assessment" className="h-56">
        {a ? (
          <div className="p-4 text-small">
            <p className={`flex items-center gap-2 font-mono text-body font-medium ${STATUS_STYLE[a.status]}`}>
              <StatusShape status={a.status} />
              {a.status.replace("_", " ").toUpperCase()}
            </p>
            <div className="mt-3 space-y-2">
              <StatCell
                label="Debt / Market Cap"
                value={`${(a.debt_to_market_cap * 100).toFixed(1)}%`}
              />
              <StatCell
                label="Interest Income Ratio"
                value={`${(a.interest_income_ratio * 100).toFixed(1)}%`}
              />
              <StatCell
                label="Non-compliant Income"
                value={`${(a.non_compliant_income_ratio * 100).toFixed(1)}%`}
              />
            </div>
            {a.notes && (
              <p className="mt-3 text-graphite">{a.notes}</p>
            )}
          </div>
        ) : (
          <p className="p-4 text-small text-graphite">Loading assessment...</p>
        )}
      </Panel>

      <Panel title={`${symbol} — Chart`} className="h-[600px] md:col-span-3">
        <TradingViewChart symbol={symbol} />
      </Panel>
    </div>
  );
}
