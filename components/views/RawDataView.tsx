"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { DataTable } from "@/components/ui/DataTable";
import { PageHeader } from "@/components/ui/PageHeader";
import { controlClass, SelectField } from "@/components/ui/SelectField";
import { num } from "@/lib/format";
import type { Dataset, Row } from "@/lib/types";

const DATASETS: { value: keyof Dataset; label: string }[] = [
  { value: "monthly", label: "Monthly totals" },
  { value: "accounts", label: "Accounts by month, state and plan" },
  { value: "cube", label: "Filing counts by month, state, court, type, plan and status" },
  { value: "recent", label: "Recent filings" },
  { value: "plans", label: "Accounts by plan (latest month)" },
  { value: "california", label: "California early access by county" },
];
const PAGE_SIZE = 100;
const DATA_BASE = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/data`;

const buttonClass =
  "h-10 cursor-pointer rounded-control border border-border-strong bg-surface px-4 text-sm font-semibold hover:bg-sunken disabled:cursor-default disabled:opacity-50";

export function RawDataView({ data }: { data: Dataset }) {
  const [name, setName] = useState<keyof Dataset>("monthly");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);

  const all: Row[] = data[name];
  const q = query.trim().toLowerCase();
  const rows = q ? all.filter((r) => Object.values(r).join(" ").toLowerCase().includes(q)) : all;
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));

  return (
    <>
      <PageHeader title="Raw data">The unfiltered sample data behind the dashboard. By state filters do not apply here.</PageHeader>
      <div className="flex flex-col gap-5 p-4 md:p-6">
        <Card title="Download">
          <ul className="flex flex-col gap-1 text-sm">
            {DATASETS.map((d) => (
              <li key={d.value}>
                <a className="font-medium text-accent-text underline" href={`${DATA_BASE}/${d.value}.csv`} download>
                  {d.value}.csv
                </a>{" "}
                <span className="text-muted">
                  {d.label}, {num(data[d.value].length)} rows
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <div className="mb-4 flex flex-wrap items-end gap-3">
            <SelectField
              label="Dataset"
              value={name}
              options={DATASETS}
              onChange={(v) => {
                setName(v as keyof Dataset);
                setQuery("");
                setPage(0);
              }}
            />
            <label className="flex flex-col gap-1 text-xs font-medium text-secondary">
              Search rows
              <input
                type="search"
                className={controlClass}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(0);
                }}
              />
            </label>
            <button type="button" className={buttonClass} disabled={page === 0} onClick={() => setPage(page - 1)}>
              Previous
            </button>
            <button type="button" className={buttonClass} disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>
              Next
            </button>
          </div>
          <p className="mb-2 text-xs text-muted">
            {num(rows.length)} of {num(all.length)} rows, page {page + 1} of {pages}
          </p>
          <DataTable
            rows={rows.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)}
            rowKey={(_, i) => String(i)}
            columns={Object.keys(all[0]).map((key) => ({ header: key, cell: (r: Row) => r[key] }))}
          />
        </Card>
      </div>
    </>
  );
}
