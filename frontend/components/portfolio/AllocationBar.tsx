import type { Holding } from "@/lib/types";
import { Panel } from "@/components/ui/Panel";

// Kit chart colours in fixed order. From the sixth holding on, the bar folds them into one "Other" part.
const PALETTE = [
  "var(--adm-chart-1)",
  "var(--adm-chart-2)",
  "var(--adm-chart-3)",
  "var(--adm-chart-4)",
  "var(--adm-chart-5)",
];
const OTHER = "var(--adm-graphite)";

const colorAt = (i: number) => (i < PALETTE.length ? PALETTE[i] : OTHER);

export function AllocationBar({ holdings }: { holdings: Holding[] }) {
  const total = holdings.reduce((sum, h) => sum + h.market_value, 0);
  const sorted = [...holdings].sort((a, b) => b.market_value - a.market_value);
  const top = sorted.slice(0, PALETTE.length);
  const otherValue = sorted.slice(PALETTE.length).reduce((sum, h) => sum + h.market_value, 0);

  return (
    <Panel title="Allocation" className="h-full" bodyClassName="p-3">
      <div className="flex h-3 w-full gap-px overflow-hidden rounded bg-surface">
        {top.map((h, i) => (
          <div
            key={h.id}
            style={{
              width: `${total > 0 ? (h.market_value / total) * 100 : 0}%`,
              backgroundColor: colorAt(i),
            }}
            title={`${h.symbol}: ${((h.market_value / total) * 100).toFixed(1)}%`}
          />
        ))}
        {otherValue > 0 && (
          <div
            style={{ width: `${(otherValue / total) * 100}%`, backgroundColor: OTHER }}
            title={`Other: ${((otherValue / total) * 100).toFixed(1)}%`}
          />
        )}
      </div>
      <ul className="mt-3 space-y-1 text-small">
        {sorted.map((h, i) => (
          <li key={h.id} className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <span
                className="inline-block h-2.5 w-2.5"
                style={{ backgroundColor: colorAt(i) }}
              />
              <span className="font-mono text-ink">{h.symbol}</span>
            </span>
            <span className="tabular text-graphite">
              {total > 0 ? ((h.market_value / total) * 100).toFixed(1) : "0.0"}%
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
