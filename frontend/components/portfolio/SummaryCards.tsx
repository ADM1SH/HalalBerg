import type { PortfolioSummary } from "@/lib/types";

export function SummaryCards({ summary }: { summary: PortfolioSummary }) {
  const cards = [
    {
      label: "Market Value",
      value: `$${summary.total_market_value.toLocaleString(undefined, {
        maximumFractionDigits: 2,
      })}`,
      accent: "text-ink",
    },
    {
      label: "Unrealized PnL",
      value: `${summary.total_unrealized_pnl >= 0 ? "+" : ""}$${summary.total_unrealized_pnl.toLocaleString(
        undefined,
        { maximumFractionDigits: 2 }
      )} (${summary.total_unrealized_pnl_percent.toFixed(2)}%)`,
      accent:
        summary.total_unrealized_pnl >= 0 ? "text-green" : "text-red-text",
    },
    {
      label: "Cash Balance",
      value: `$${summary.cash_balance.toLocaleString(undefined, {
        maximumFractionDigits: 2,
      })}`,
      accent: "text-ink",
    },
    {
      label: "Zakat Due",
      value: `$${summary.zakat_due.toLocaleString(undefined, {
        maximumFractionDigits: 2,
      })}`,
      accent: "text-ink",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-2 p-2 md:grid-cols-4">
      {cards.map((c) => (
        <div
          key={c.label}
          className="rounded border border-line bg-surface p-3 shadow-card"
        >
          <p className="adm-label">
            {c.label}
          </p>
          <p className={`tabular mt-1 text-h3 font-medium ${c.accent}`}>
            {c.value}
          </p>
        </div>
      ))}
    </div>
  );
}
