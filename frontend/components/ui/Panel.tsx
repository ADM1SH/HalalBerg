import type { ReactNode } from "react";

interface PanelProps {
  title: string;
  accessory?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function Panel({
  title,
  accessory,
  children,
  className = "",
  bodyClassName = "",
}: PanelProps) {
  return (
    <section
      className={`flex min-h-0 min-w-0 flex-col rounded border border-line bg-surface shadow-card ${className}`}
    >
      <header className="flex min-h-11 shrink-0 flex-wrap items-center justify-between gap-2 border-b-4 border-double border-ink px-3 py-1">
        <h2 className="adm-label">{title}</h2>
        {accessory}
      </header>
      <div className={`min-h-0 flex-1 overflow-auto ${bodyClassName}`}>
        {children}
      </div>
    </section>
  );
}
