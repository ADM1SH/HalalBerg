"use client";

import { api } from "@/lib/api";
import { usePolling } from "@/lib/usePolling";
import type { RiskSignal } from "@/lib/types";
import { Panel } from "@/components/ui/Panel";

const LEVEL_COLOR: Record<RiskSignal["level"], string> = {
  low: "text-green",
  elevated: "text-graphite",
  high: "text-red-text",
  critical: "text-red-text",
};

export function RiskSignalPanel() {
  const { data, error } = usePolling<RiskSignal>(
    (signal) => api.risk(signal) as Promise<RiskSignal>,
    30000
  );

  return (
    <Panel title="Geopolitical Risk Signal" className="h-full">
      {error && <p className="p-3 text-small text-red-text">{error}</p>}
      {data && (
        <div className="flex h-full flex-col gap-2 p-3 text-small">
          <div className="flex items-baseline gap-2">
            <span className="tabular text-h2 font-medium text-ink">
              {data.escalation_score}
            </span>
            <span className={`font-mono text-label font-medium uppercase tracking-[0.06em] ${LEVEL_COLOR[data.level]}`}>
              {data.level}
            </span>
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-label text-graphite">
            {Object.entries(data.categories).map(([category, count]) => (
              <span key={category}>
                {category} {count}
              </span>
            ))}
          </div>
          <ul className="min-h-0 flex-1 divide-y divide-line overflow-auto">
            {data.top_signals.map((signal) => (
              <li key={signal.headline} className="py-1.5 text-ink">
                {signal.headline}
              </li>
            ))}
          </ul>
          <p className="shrink-0 text-label text-graphite">
            Signal concept inspired by{" "}
            <a
              href="https://github.com/koala73/worldmonitor"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue underline"
            >
              World Monitor
            </a>{" "}
            by Elie Habib (AGPL-3.0) — independent reimplementation, no
            shared code.
          </p>
        </div>
      )}
    </Panel>
  );
}
