import Link from "next/link";
import type { ScreenerRow } from "@/lib/types";
import { DataTable, type DataTableColumn } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";

const COLUMNS: DataTableColumn<ScreenerRow>[] = [
  {
    key: "symbol",
    label: "Symbol",
    render: (r) => (
      <Link
        href={`/stock/${r.symbol}`}
        className="font-mono font-medium text-blue underline-offset-2 hover:underline"
      >
        {r.symbol}
      </Link>
    ),
  },
  {
    key: "name",
    label: "Name",
    render: (r) => <span className="text-ink">{r.name}</span>,
  },
  {
    key: "sector",
    label: "Sector",
    render: (r) => <span className="text-graphite">{r.sector}</span>,
  },
  { key: "price", label: "Price", align: "right", render: (r) => r.price.toFixed(2) },
  {
    key: "market_cap",
    label: "Mkt Cap",
    align: "right",
    render: (r) => (
      <span className="text-graphite">${(r.market_cap / 1_000_000_000).toFixed(1)}B</span>
    ),
  },
  {
    key: "debt_to_market_cap",
    label: "Debt/Cap",
    align: "right",
    render: (r) => (
      <span className="text-graphite">{(r.debt_to_market_cap * 100).toFixed(1)}%</span>
    ),
  },
  {
    key: "non_compliant_income_ratio",
    label: "Non-Compl Inc",
    align: "right",
    render: (r) => (
      <span className="text-graphite">
        {(r.non_compliant_income_ratio * 100).toFixed(1)}%
      </span>
    ),
  },
  { key: "status", label: "Status", render: (r) => <StatusBadge status={r.status} /> },
  {
    key: "notes",
    label: "Why",
    render: (r) => (
      <div title={r.notes} className="max-w-48 truncate text-graphite">
        {r.notes}
      </div>
    ),
  },
];

export function ScreenerTable({ rows }: { rows: ScreenerRow[] }) {
  return <DataTable columns={COLUMNS} rows={rows} rowKey={(r) => r.symbol} />;
}
