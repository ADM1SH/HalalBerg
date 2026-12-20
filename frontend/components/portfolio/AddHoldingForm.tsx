"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import type { Quote } from "@/lib/types";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";

export function AddHoldingForm({
  symbols,
  onAdded,
}: {
  symbols: Quote[];
  onAdded?: () => void;
}) {
  const [symbol, setSymbol] = useState(symbols[0]?.symbol ?? "");
  const [quantity, setQuantity] = useState("");
  const [averageCost, setAverageCost] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await api.addHolding({
        symbol,
        quantity: Number(quantity),
        average_cost: Number(averageCost),
      });
      setQuantity("");
      setAverageCost("");
      onAdded?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add holding");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="mx-2 mb-2 flex flex-wrap items-end gap-3 rounded border border-line bg-surface p-3 text-small shadow-card"
    >
      <label className="flex flex-col gap-1">
        <span className="adm-label">Symbol</span>
        <Select
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
          options={symbols.map((q) => ({ value: q.symbol, label: q.symbol }))}
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="adm-label">Quantity</span>
        <Input
          type="number"
          min="0"
          step="any"
          required
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="w-28 font-mono"
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="adm-label">Avg Cost</span>
        <Input
          type="number"
          min="0"
          step="any"
          required
          value={averageCost}
          onChange={(e) => setAverageCost(e.target.value)}
          className="w-28 font-mono"
        />
      </label>
      <Button type="submit" disabled={saving || !symbol}>
        {saving ? "Adding..." : "Add Holding"}
      </Button>
      {error && <span className="text-red-text">{error}</span>}
    </form>
  );
}
