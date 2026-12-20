export function PriceChange({
  change,
  changePercent,
  compact = false,
}: {
  change: number;
  changePercent: number;
  compact?: boolean;
}) {
  const isUp = change > 0;
  const isFlat = change === 0;
  const color = isFlat
    ? "text-graphite"
    : isUp
      ? "text-green"
      : "text-red-text";
  const sign = isUp ? "+" : "";

  return (
    <span className={`tabular ${color}`}>
      {sign}
      {change.toFixed(2)}
      {!compact && (
        <>
          {" "}
          ({sign}
          {changePercent.toFixed(2)}%)
        </>
      )}
    </span>
  );
}
