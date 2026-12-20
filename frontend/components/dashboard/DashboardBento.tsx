import { WatchlistPanel } from "./WatchlistPanel";
import { GoldNisabPanel } from "./GoldNisabPanel";
import { NewsPanel } from "./NewsPanel";
import { ShariahBreakdownPanel } from "./ShariahBreakdownPanel";
import { RiskSignalPanel } from "./RiskSignalPanel";
import { LiveChannelsPanel } from "./LiveChannelsPanel";

// Fixed row heights on desktop: long lists scroll inside their panel and do not squeeze the top rows.
export function DashboardBento() {
  return (
    <div className="grid grid-cols-1 gap-2 p-2 md:grid-cols-3 md:grid-rows-[340px_340px_420px_auto]">
      <div className="min-h-0 md:col-span-2 md:row-span-2">
        <WatchlistPanel />
      </div>
      <div className="min-h-0">
        <GoldNisabPanel />
      </div>
      <div className="min-h-0">
        <ShariahBreakdownPanel />
      </div>
      <div className="min-h-0 md:col-span-2">
        <NewsPanel />
      </div>
      <div className="min-h-0">
        <RiskSignalPanel />
      </div>
      <div className="min-h-0 md:col-span-3">
        <LiveChannelsPanel />
      </div>
    </div>
  );
}
