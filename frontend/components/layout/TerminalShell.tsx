import type { ReactNode } from "react";
import { TopNavBar } from "./TopNavBar";
import { SideNavBar } from "./SideNavBar";
import { NewsTicker } from "./NewsTicker";

export function TerminalShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-paper text-ink">
      <TopNavBar />
      <NewsTicker />
      <div className="flex min-h-0 flex-1">
        <SideNavBar />
        <main className="adm-grid adm-paper-grain min-w-0 flex-1 overflow-auto bg-paper">{children}</main>
      </div>
    </div>
  );
}
