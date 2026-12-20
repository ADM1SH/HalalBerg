"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/ui/icons";

const ITEMS: { href: string; label: string; title: string; icon: IconName }[] = [
  { href: "/", label: "DASH", title: "Dashboard", icon: "layout-dashboard" },
  { href: "/portfolio", label: "PORT", title: "Portfolio", icon: "wallet" },
  { href: "/screener", label: "EQS", title: "Equity Screener", icon: "scan-search" },
  { href: "/options", label: "OPT", title: "Options", icon: "calculator" },
  { href: "/optimization", label: "OPTM", title: "Optimization", icon: "chart-spline" },
];

export function SideNavBar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-[72px] shrink-0 flex-col items-center gap-2 border-r border-line bg-surface py-4">
      <div className="mb-3 flex flex-col items-center gap-1 text-ink">
        <Icon name="terminal" size={24} />
        <span className="font-mono text-label font-medium tracking-[0.06em] text-blue">HB_TERM</span>
      </div>
      {ITEMS.map((item) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            title={item.title}
            aria-label={item.title}
            aria-current={active ? "page" : undefined}
            className={`adm-press flex h-14 w-14 flex-col items-center justify-center gap-1 rounded font-mono text-label font-medium tracking-[0.06em] transition-colors ${
              active
                ? "bg-ink text-on-primary"
                : "text-graphite hover:bg-raised hover:text-ink"
            }`}
          >
            <Icon name={item.icon} />
            <span aria-hidden="true">{item.label}</span>
          </Link>
        );
      })}
      <div className="mt-auto font-mono text-label text-graphite">V2.0.4</div>
    </aside>
  );
}
