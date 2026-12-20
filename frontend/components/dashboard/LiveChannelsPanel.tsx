"use client";

import { useState } from "react";
import { Panel } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";

// Real, verified YouTube channel IDs — the /embed/live_stream?channel=
// format always resolves to whatever that channel is currently
// broadcasting live, no API key needed.
const CHANNELS = [
  { id: "UCIALMKvObZNtJ6AmdCLP7Lg", label: "Bloomberg TV" },
  { id: "UCNye-wNBqNL5ZzHSJj3l8Bg", label: "Al Jazeera English" },
  { id: "UCEAZeUIeJs0IjQiqTCdVSIg", label: "Yahoo Finance" },
];

export function LiveChannelsPanel() {
  const [channel, setChannel] = useState(CHANNELS[0]);

  return (
    <Panel
      title="Live Channels"
      className="h-full"
      accessory={
        <div className="flex flex-wrap gap-2">
          {CHANNELS.map((c) => (
            <Button
              key={c.id}
              size="sm"
              variant={channel.id === c.id ? "ghostActive" : "ghost"}
              onClick={() => setChannel(c)}
            >
              {c.label}
            </Button>
          ))}
        </div>
      }
    >
      <div className="flex h-full flex-col">
        <div className="aspect-video w-full bg-code">
          <iframe
            key={channel.id}
            src={`https://www.youtube.com/embed/live_stream?channel=${channel.id}`}
            title={channel.label}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <p className="p-2 text-label text-graphite">
          Live channel embeds inspired by{" "}
          <a
            href="https://github.com/koala73/worldmonitor"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue underline"
          >
            World Monitor
          </a>{" "}
          by Elie Habib (AGPL-3.0) — independent implementation via
          YouTube&apos;s public live-stream embed, no shared code.
        </p>
      </div>
    </Panel>
  );
}
