"use client";

import { api } from "@/lib/api";
import { usePolling } from "@/lib/usePolling";
import type { NewsItem } from "@/lib/types";

export function NewsTicker() {
  const { data } = usePolling<NewsItem[]>(
    (signal) => api.news(signal) as Promise<NewsItem[]>,
    30000
  );

  const headlines = data ?? [];
  if (headlines.length === 0) return null;

  // Duplicated so the CSS marquee loops seamlessly at -50%.
  const track = [...headlines, ...headlines];

  return (
    <div className="ticker-band flex h-8 shrink-0 items-center overflow-hidden border-b border-line bg-surface">
      <span className="flex h-full shrink-0 items-center bg-ink px-3 font-mono text-label font-medium uppercase tracking-[0.06em] text-on-primary">
        Live
      </span>
      <div className="animate-ticker flex shrink-0 whitespace-nowrap">
        {track.map((item, i) => (
          <span key={`${item.id}-${i}`} className="px-4 text-small text-graphite">
            <span className="font-mono text-label uppercase tracking-[0.06em] text-blue">{item.source}</span>
            {" · "}
            {item.headline}
          </span>
        ))}
      </div>
    </div>
  );
}
