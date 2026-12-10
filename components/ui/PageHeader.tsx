import type { ReactNode } from "react";

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="border-b border-border bg-surface px-4 py-4 md:px-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
        <span className="rounded-control border border-warning-border bg-warning-bg px-3 py-1.5 text-xs font-medium text-warning-text">
          Sample data. Every number, filing and firm is made up. Do not quote.
        </span>
      </div>
      {children && <p className="mt-1 text-sm text-secondary">{children}</p>}
    </header>
  );
}
