"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Overview" },
  { href: "/states", label: "By state" },
  { href: "/raw", label: "Raw data" },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="border-b border-border bg-surface md:sticky md:top-0 md:h-screen md:w-56 md:shrink-0 md:border-r md:border-b-0">
      <p className="px-5 pt-4 pb-2 text-lg font-semibold tracking-tight md:py-5">
        Court<span className="text-accent">path</span>
      </p>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col">
        {LINKS.map(({ href, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`whitespace-nowrap rounded-control border-l-[3px] px-3 py-2 text-sm font-medium ${
                active ? "border-accent bg-accent-soft text-accent-text" : "border-transparent text-secondary hover:bg-sunken"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
