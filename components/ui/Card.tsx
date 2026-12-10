import type { ReactNode } from "react";

export function Card({ title, children, className = "" }: { title?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`min-w-0 rounded-card border border-border bg-surface p-5 shadow-card ${className}`}>
      {title && <h2 className="mb-3 text-base font-semibold tracking-tight">{title}</h2>}
      {children}
    </section>
  );
}
