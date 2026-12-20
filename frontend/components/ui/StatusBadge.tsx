type ShariahStatus = "compliant" | "questionable" | "non_compliant";

const STATUS_LABEL: Record<ShariahStatus, string> = {
  compliant: "Compliant",
  questionable: "Questionable",
  non_compliant: "Non-compliant",
};

// Kit status: colour plus shape plus label. Success is a green circle, warning a
// yellow triangle, error a red square.
const STATUS_COLOR: Record<ShariahStatus, string> = {
  compliant: "text-green",
  questionable: "text-yellow-text",
  non_compliant: "text-red-text",
};

const STATUS_SHAPE: Record<ShariahStatus, string> = {
  compliant: "adm-shape-circle",
  questionable: "adm-shape-triangle",
  non_compliant: "adm-shape-square",
};

export function StatusShape({ status }: { status: ShariahStatus }) {
  return <span aria-hidden="true" className={`adm-shape ${STATUS_SHAPE[status]}`} />;
}

export function StatusBadge({
  status,
  mode = "label",
}: {
  status: ShariahStatus;
  mode?: "label" | "check";
}) {
  if (mode === "check") {
    return (
      <span className={`inline-flex items-center gap-1.5 ${STATUS_COLOR[status]}`}>
        <StatusShape status={status} />
        <span aria-hidden="true">{status === "compliant" ? "✓" : "✕"}</span>
        <span className="sr-only">{STATUS_LABEL[status]}</span>
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-1.5 font-medium ${STATUS_COLOR[status]}`}>
      <StatusShape status={status} />
      {STATUS_LABEL[status]}
    </span>
  );
}
