import type { Holding } from "@/lib/types";
import { Panel } from "@/components/ui/Panel";
import { PriceChange } from "@/components/ui/PriceChange";
import { DataTable, type DataTableColumn } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Icon } from "@/components/ui/icons";

export function HoldingsTable({
  holdings,
  onDelete,
}: {
  holdings: Holding[];
  onDelete?: (id: number) => void;
}) {
  const columns: DataTableColumn<Holding>[] = [
    {
      key: "symbol",
      label: "Symbol",
      render: (h) => <span className="font-mono font-medium text-ink">{h.symbol}</span>,
    },
    {
      key: "quantity",
      label: "Qty",
      align: "right",
      render: (h) => <span className="text-graphite">{h.quantity}</span>,
    },
    {
      key: "average_cost",
      label: "Avg Cost",
      align: "right",
      render: (h) => <span className="text-graphite">{h.average_cost.toFixed(2)}</span>,
    },
    {
      key: "current_price",
      label: "Price",
      align: "right",
      render: (h) => h.current_price.toFixed(2),
    },
    {
      key: "market_value",
      label: "Value",
      align: "right",
      render: (h) => h.market_value.toLocaleString(undefined, { maximumFractionDigits: 2 }),
    },
    {
      key: "pnl",
      label: "PnL",
      align: "right",
      render: (h) => (
        <PriceChange change={h.unrealized_pnl} changePercent={h.unrealized_pnl_percent} compact />
      ),
    },
    {
      key: "halal",
      label: "Halal",
      align: "center",
      render: (h) => (
        <StatusBadge status={h.is_shariah_compliant ? "compliant" : "non_compliant"} mode="check" />
      ),
    },
    ...(onDelete
      ? [
          {
            key: "delete",
            label: "",
            align: "center" as const,
            render: (h: Holding) => (
              <button
                onClick={() => onDelete(h.id)}
                className="adm-press inline-flex h-11 w-11 items-center justify-center rounded text-graphite transition-colors hover:bg-raised hover:text-red-text"
                aria-label={`Remove ${h.symbol}`}
              >
                <Icon name="x" size={18} />
              </button>
            ),
          },
        ]
      : []),
  ];

  return (
    <Panel title="Holdings" className="h-full">
      <DataTable columns={columns} rows={holdings} rowKey={(h) => h.id} />
    </Panel>
  );
}
