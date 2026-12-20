"use client";

import { api } from "@/lib/api";
import { usePolling } from "@/lib/usePolling";
import type { PortfolioSummary, Quote } from "@/lib/types";
import { SummaryCards } from "@/components/portfolio/SummaryCards";
import { HoldingsTable } from "@/components/portfolio/HoldingsTable";
import { AllocationBar } from "@/components/portfolio/AllocationBar";
import { AddHoldingForm } from "@/components/portfolio/AddHoldingForm";

export default function PortfolioPage() {
  const { data, error, loading, refetch } = usePolling<PortfolioSummary>(
    (signal) => api.portfolio(signal) as Promise<PortfolioSummary>,
    8000
  );
  const { data: quotes } = usePolling<Quote[]>(
    (signal) => api.quotes(signal) as Promise<Quote[]>,
    30000
  );

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center text-small text-graphite">
        Loading portfolio...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex h-full items-center justify-center text-small text-red-text">
        {error ?? "No portfolio data"}
      </div>
    );
  }

  const handleDelete = async (id: number) => {
    await api.deleteHolding(id);
    refetch();
  };

  return (
    <div className="flex h-full flex-col">
      <SummaryCards summary={data} />
      {quotes && quotes.length > 0 && (
        <AddHoldingForm symbols={quotes} onAdded={refetch} />
      )}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-2 p-2 pt-0 md:grid-cols-3">
        <div className="md:col-span-2">
          <HoldingsTable holdings={data.holdings} onDelete={handleDelete} />
        </div>
        <div>
          <AllocationBar holdings={data.holdings} />
        </div>
      </div>
    </div>
  );
}
