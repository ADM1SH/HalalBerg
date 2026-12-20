"use client";

import { api } from "@/lib/api";
import { usePolling } from "@/lib/usePolling";
import type { Quote } from "@/lib/types";
import { Panel } from "@/components/ui/Panel";
import { StatusShape } from "@/components/ui/StatusBadge";

export function ShariahBreakdownPanel() {
  const { data } = usePolling<Quote[]>(
    (signal) => api.quotes(signal) as Promise<Quote[]>,
    10000
  );

  const quotes = data ?? [];
  const compliant = quotes.filter((q) => q.is_shariah_compliant).length;
  const total = quotes.length;
  const compliantPct = total > 0 ? (compliant / total) * 100 : 0;

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - compliantPct / 100);

  // This chart shows status, so it uses the status colours. The legend adds the kit shapes.
  return (
    <Panel title="Shariah Compliance" className="h-full">
      <div className="flex h-full items-center justify-center gap-4 p-3">
        <svg
          width="100"
          height="100"
          viewBox="0 0 100 100"
          role="img"
          aria-label={`${compliantPct.toFixed(0)}% compliant`}
        >
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="var(--adm-red)"
            strokeWidth="12"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="var(--adm-green)"
            strokeWidth="12"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 50 50)"
          />
          <text
            x="50"
            y="56"
            textAnchor="middle"
            fill="var(--adm-ink)"
            fontFamily="var(--adm-font-mono)"
            fontSize="18"
            fontWeight="500"
          >
            {compliantPct.toFixed(0)}%
          </text>
        </svg>
        <div className="space-y-1 text-small">
          <p className="flex items-center gap-2 text-green">
            <StatusShape status="compliant" />
            Compliant ({compliant})
          </p>
          <p className="flex items-center gap-2 text-red-text">
            <StatusShape status="non_compliant" />
            Non-compliant ({total - compliant})
          </p>
          <p className="mt-1 font-mono text-label uppercase tracking-[0.06em] text-graphite">{total} tracked</p>
        </div>
      </div>
    </Panel>
  );
}
