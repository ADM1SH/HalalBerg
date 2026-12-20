"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/", label: "Dashboard" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/screener", label: "Screener" },
  { href: "/options", label: "Options" },
  { href: "/optimization", label: "Optimization" },
];

export function TopNavBar() {
  const [now, setNow] = useState<Date | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b-[1.5px] border-ink bg-surface px-4">
      <div className="flex min-w-0 items-center gap-6">
        <Link href="/" className="flex min-h-11 items-center gap-2">
          <span className="font-display text-h3 font-bold tracking-tight text-ink">
            HALAL<span className="text-blue">BURG</span>
          </span>
          <span className="adm-label hidden sm:inline">Terminal</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {LINKS.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center border-b-2 px-2 font-mono text-label font-medium uppercase tracking-[0.06em] transition-colors ${
                  active
                    ? "border-ink text-ink"
                    : "border-transparent text-graphite hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <input
          type="text"
          placeholder="CMD..."
          aria-label="Command"
          className="hidden h-11 w-56 rounded-input border-[1.5px] border-ink bg-surface px-3 font-mono text-small text-ink placeholder:text-graphite lg:block"
        />
        <span className="tabular whitespace-nowrap text-small text-ink">
          {now
            ? `${now.toLocaleTimeString("en-GB", { hour12: false, timeZone: "UTC" })} GMT`
            : "--:--:-- GMT"}
        </span>
        {/* public/theme.js wires this button and sets its aria-label, so React does not own them. */}
        <button
          id="theme-toggle"
          className="theme-toggle adm-press"
          type="button"
          suppressHydrationWarning
        >
          <svg className="i-moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
          </svg>
          <svg className="i-sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" />
            <path d="m19.07 4.93-1.41 1.41" />
          </svg>
          <span className="t-dark">Dark mode</span>
          <span className="t-light">Light mode</span>
        </button>
      </div>
    </header>
  );
}
