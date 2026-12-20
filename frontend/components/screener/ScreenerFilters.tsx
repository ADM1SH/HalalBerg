"use client";

import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

export interface ScreenerFilterState {
  search: string;
  status: "" | "compliant" | "non_compliant" | "questionable";
  sector: string;
}

export function ScreenerFilters({
  value,
  onChange,
  sectors,
}: {
  value: ScreenerFilterState;
  onChange: (next: ScreenerFilterState) => void;
  sectors: string[];
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-line bg-surface p-2">
      <Input
        type="text"
        placeholder="Search symbol or name..."
        aria-label="Search symbol or name"
        value={value.search}
        onChange={(e) => onChange({ ...value, search: e.target.value })}
        className="w-full sm:w-64"
      />
      <Select
        value={value.status}
        aria-label="Compliance status"
        onChange={(e) =>
          onChange({ ...value, status: e.target.value as ScreenerFilterState["status"] })
        }
        options={[
          { value: "", label: "All compliance" },
          { value: "compliant", label: "Compliant" },
          { value: "questionable", label: "Questionable" },
          { value: "non_compliant", label: "Non-compliant" },
        ]}
      />
      <Select
        value={value.sector}
        aria-label="Sector"
        onChange={(e) => onChange({ ...value, sector: e.target.value })}
        options={[
          { value: "", label: "All sectors" },
          ...sectors.map((s) => ({ value: s, label: s })),
        ]}
      />
    </div>
  );
}
