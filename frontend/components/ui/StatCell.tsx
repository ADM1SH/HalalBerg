import type { ReactNode } from "react";

export function StatCell({
  label,
  value,
  accentClassName = "text-ink",
}: {
  label: string;
  value: ReactNode;
  accentClassName?: string;
}) {
  return (
    <div>
      <p className="adm-label">{label}</p>
      <p className={`tabular text-small font-medium ${accentClassName}`}>{value}</p>
    </div>
  );
}
