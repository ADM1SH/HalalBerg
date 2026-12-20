"use client";

import { api } from "@/lib/api";
import { usePolling } from "@/lib/usePolling";
import type { GoldSilverSpot, NisabThreshold } from "@/lib/types";
import { Panel } from "@/components/ui/Panel";

export function GoldNisabPanel() {
  const spot = usePolling<GoldSilverSpot[]>(
    (signal) => api.goldSilverSpot(signal) as Promise<GoldSilverSpot[]>,
    10000
  );
  const nisab = usePolling<NisabThreshold>(
    (signal) => api.nisab(signal) as Promise<NisabThreshold>,
    30000
  );

  const gold = spot.data?.find((s) => s.metal === "gold");
  const silver = spot.data?.find((s) => s.metal === "silver");

  return (
    <Panel title="Gold / Silver & Nisab" className="h-full">
      <div className="grid grid-cols-2 gap-3 p-3 text-small">
        <MetalCell label="Gold / oz" spot={gold} />
        <MetalCell label="Silver / oz" spot={silver} />
      </div>
      {nisab.data && (
        <div className="border-t border-line px-3 py-2 text-small">
          <p className="adm-label">
            Applicable Nisab (silver standard)
          </p>
          <p className="tabular text-h3 font-medium text-ink">
            ${nisab.data.applicable_nisab_value.toLocaleString()}
          </p>
        </div>
      )}
      {(spot.error || nisab.error) && (
        <p className="p-3 text-small text-red-text">
          {spot.error ?? nisab.error}
        </p>
      )}
    </Panel>
  );
}

function MetalCell({
  label,
  spot,
}: {
  label: string;
  spot?: GoldSilverSpot;
}) {
  return (
    <div className="rounded border border-line bg-paper p-2">
      <p className="adm-label">{label}</p>
      <p className="tabular text-body font-medium text-ink">
        {spot ? `$${spot.spot_price_per_ounce.toFixed(2)}` : "—"}
      </p>
      {spot && (
        <p
          className={`tabular ${
            spot.change_percent >= 0 ? "text-green" : "text-red-text"
          }`}
        >
          {spot.change_percent >= 0 ? "+" : ""}
          {spot.change_percent.toFixed(2)}%
        </p>
      )}
    </div>
  );
}
