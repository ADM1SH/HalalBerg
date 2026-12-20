import type { ReactNode } from "react";

type ColumnAlign = "left" | "right" | "center";

// Right-aligned columns hold numbers, so they use the mono face with tabular figures.
const ALIGN_CLASSES: Record<ColumnAlign, string> = {
  left: "text-left",
  right: "text-right font-mono tabular-nums",
  center: "text-center",
};

export interface DataTableColumn<T> {
  key: string;
  label: string;
  align?: ColumnAlign;
  render?: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string | number;
}

export function DataTable<T>({ columns, rows, rowKey }: DataTableProps<T>) {
  return (
    <table className="w-full border-collapse text-small text-ink">
      <thead className="sticky top-0 z-10 bg-surface">
        <tr>
          {columns.map((c) => (
            <th
              key={c.key}
              scope="col"
              className={`whitespace-nowrap px-3 py-2 font-mono shadow-[inset_0_-1px_0_var(--adm-line)] text-label font-medium uppercase tracking-[0.06em] text-blue ${ALIGN_CLASSES[c.align ?? "left"]}`}
            >
              {c.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr
            key={rowKey(row)}
            className="border-b border-line transition-colors hover:bg-raised"
          >
            {columns.map((c) => (
              <td key={c.key} className={`whitespace-nowrap px-3 py-1 ${ALIGN_CLASSES[c.align ?? "left"]}`}>
                {c.render ? c.render(row) : String((row as Record<string, unknown>)[c.key] ?? "")}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
