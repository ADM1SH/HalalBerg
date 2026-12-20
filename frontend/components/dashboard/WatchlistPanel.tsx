"use client";

import Link from "next/link";
import { api } from "@/lib/api";
import { usePolling } from "@/lib/usePolling";
import type { Quote } from "@/lib/types";
import { Panel } from "@/components/ui/Panel";
import { PriceChange } from "@/components/ui/PriceChange";
import { DataTable, type DataTableColumn } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";

const COLUMNS: DataTableColumn<Quote>[] = [
  {
    key: "symbol",
    label: "Symbol",
    render: (q) => (
      <Link
        href={`/stock/${q.symbol}`}
        className="font-mono font-medium text-blue underline-offset-2 hover:underline"
      >
        {q.symbol}
      </Link>
    ),
  },
  {
    key: "sector",
    label: "Sector",
    render: (q) => <span className="text-graphite">{q.sector}</span>,
  },
  {
    key: "price",
    label: "Price",
    align: "right",
    render: (q) => q.price.toFixed(2),
  },
  {
    key: "chg",
    label: "Chg",
    align: "right",
    render: (q) => <PriceChange change={q.change} changePercent={q.change_percent} compact />,
  },
  {
    key: "halal",
    label: "Halal",
    align: "center",
    render: (q) => (
      <StatusBadge status={q.is_shariah_compliant ? "compliant" : "non_compliant"} mode="check" />
    ),
  },
];

export function WatchlistPanel() {
  const { data, error } = usePolling<Quote[]>(
    (signal) => api.quotes(signal) as Promise<Quote[]>,
    5000
  );

  return (
    <Panel title="Watchlist" className="adm-ticks h-full">
      {error && <p className="p-3 text-small text-red-text">{error}</p>}
      <DataTable columns={COLUMNS} rows={data ?? []} rowKey={(q) => q.symbol} />
    </Panel>
  );
}
