"use client";

import { api } from "@/lib/api";
import { usePolling } from "@/lib/usePolling";
import type { NewsItem } from "@/lib/types";
import { Panel } from "@/components/ui/Panel";

const SENTIMENT_COLOR: Record<NewsItem["sentiment"], string> = {
  positive: "text-green",
  neutral: "text-graphite",
  negative: "text-red-text",
};

export function NewsPanel() {
  const { data, error } = usePolling<NewsItem[]>(
    (signal) => api.news(signal) as Promise<NewsItem[]>,
    15000
  );

  return (
    <Panel title="News Feed" className="h-full">
      {error && <p className="p-3 text-small text-red-text">{error}</p>}
      <ul className="divide-y divide-line">
        {(data ?? []).map((item) => (
          <li key={item.id} className="px-3 py-2 text-small">
            <div className="flex items-start justify-between gap-2">
              <p className="text-ink">{item.headline}</p>
              <span
                className={`shrink-0 font-mono text-label font-medium uppercase tracking-[0.06em] ${SENTIMENT_COLOR[item.sentiment]}`}
              >
                {item.sentiment}
              </span>
            </div>
            <p className="mt-1 text-graphite">
              {item.source} · {new Date(item.published_at).toLocaleTimeString()}
            </p>
            {item.related_symbols.length > 0 && (
              <p className="mt-1 tabular text-blue">
                {item.related_symbols.join(", ")}
              </p>
            )}
          </li>
        ))}
      </ul>
    </Panel>
  );
}
