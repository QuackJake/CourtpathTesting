"use client";

import { useState } from "react";
import { TrendChart } from "@/components/charts/TrendChart";
import { Card } from "@/components/ui/Card";
import { DataTable } from "@/components/ui/DataTable";
import { PageHeader } from "@/components/ui/PageHeader";
import { SelectField } from "@/components/ui/SelectField";
import { StatCard } from "@/components/ui/StatCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { money, num, percent, shortMonth } from "@/lib/format";
import { accountTotals, filingStats, filterFilings, matches, unique } from "@/lib/metrics";
import type { Dataset, Filters } from "@/lib/types";

export function StatesView({ data }: { data: Pick<Dataset, "cube" | "accounts" | "recent"> }) {
  const { cube, accounts, recent } = data;
  const months = unique(cube.map((r) => r.month)).sort();
  const defaults: Filters = { state: "", from: months[0], to: months[months.length - 1], court: "", case_type: "", plan: "", status: "" };
  const [filters, setFilters] = useState(defaults);

  const set = (key: keyof Filters, value: string) =>
    setFilters((f) => {
      const next = { ...f, [key]: value };
      if (key === "state") next.court = "";
      if (key === "from" && value > f.to) next.to = value;
      if (key === "to" && value < f.from) next.from = value;
      return next;
    });

  const options = (key: "state" | "court" | "case_type" | "plan" | "status") => {
    const pool = key === "court" && filters.state ? cube.filter((r) => r.state === filters.state) : cube;
    return [{ value: "", label: "All" }, ...unique(pool.map((r) => r[key])).sort().map((v) => ({ value: v, label: v }))];
  };
  const monthOptions = months.map((m) => ({ value: m, label: shortMonth(m) }));

  const filings = filterFilings(cube, filters);
  const stats = filingStats(filings);
  const totals = accountTotals(accounts, filters);
  const states = unique(cube.map((r) => r.state)).filter((s) => !filters.state || s === filters.state);
  const byState = states.map((state) => ({
    state,
    ...filingStats(filings.filter((r) => r.state === state)),
    ...accountTotals(accounts, filters, state),
  }));
  const byCaseType = unique(filings.map((r) => r.case_type))
    .map((type) => ({ type, filings: filingStats(filings.filter((r) => r.case_type === type)).filings }))
    .sort((a, b) => b.filings - a.filings);
  const byCourt = unique(filings.map((r) => r.court))
    .map((court) => {
      const rows = filings.filter((r) => r.court === court);
      return { court, state: rows[0].state, ...filingStats(rows) };
    })
    .sort((a, b) => b.filings - a.filings);
  const trendMonths = months.filter((m) => m >= filters.from && m <= filters.to);
  const largest = Math.max(1, ...byCaseType.map((t) => t.filings));

  return (
    <>
      <PageHeader title="By state">California has not launched. Its figures are made up to show how it would look after launch.</PageHeader>
      <div className="flex flex-col gap-5 p-4 md:p-6">
        <Card className="!p-4">
          <div className="flex flex-wrap items-end gap-3">
            <SelectField label="State" value={filters.state} options={options("state")} onChange={(v) => set("state", v)} />
            <SelectField label="From month" value={filters.from} options={monthOptions} onChange={(v) => set("from", v)} />
            <SelectField label="To month" value={filters.to} options={monthOptions} onChange={(v) => set("to", v)} />
            <SelectField label="Court or county" value={filters.court} options={options("court")} onChange={(v) => set("court", v)} />
            <SelectField label="Case type" value={filters.case_type} options={options("case_type")} onChange={(v) => set("case_type", v)} />
            <SelectField label="Plan" value={filters.plan} options={options("plan")} onChange={(v) => set("plan", v)} />
            <SelectField label="Filing status" value={filters.status} options={options("status")} onChange={(v) => set("status", v)} />
            <button
              type="button"
              onClick={() => setFilters(defaults)}
              className="h-10 cursor-pointer rounded-control border border-border-strong bg-surface px-4 text-sm font-semibold hover:bg-sunken"
            >
              Clear filters
            </button>
          </div>
          <p className="mt-3 text-xs text-muted">
            Court, case type and status filters change filing numbers only. Accounts, users and revenue follow state, plan and the &quot;To&quot; month.
          </p>
        </Card>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4">
          <StatCard label="Filings" value={num(stats.filings)} note="All months in the range" />
          <StatCard label="Rejection rate" value={percent(stats.rejectionRate)} note="Rejected share of the filings shown" />
          <StatCard label="Paying accounts" value={num(totals.accounts)} note={'At the end of the "To" month'} />
          <StatCard label="Active users" value={num(totals.activeUsers)} note={'In the "To" month'} />
          <StatCard label="Monthly recurring revenue" value={money(totals.mrr)} note={'In the "To" month'} />
        </div>

        <Card title="State comparison">
          <DataTable
            rows={byState}
            rowKey={(r) => r.state}
            columns={[
              { header: "State", cell: (r) => <span className="font-medium">{r.state}</span> },
              { header: "Filings", cell: (r) => num(r.filings), align: "right" },
              { header: "Rejection rate", cell: (r) => percent(r.rejectionRate), align: "right" },
              { header: "Paying accounts", cell: (r) => num(r.accounts), align: "right" },
              { header: "Active users", cell: (r) => num(r.activeUsers), align: "right" },
              { header: "Monthly revenue", cell: (r) => money(r.mrr), align: "right" },
            ]}
          />
        </Card>

        <div className="grid gap-4 lg:grid-cols-2">
          {states.map((state) => (
            <Card key={state} title={`Filings per month: ${state}`}>
              <TrendChart
                name="Filings"
                data={trendMonths.map((m) => ({
                  label: shortMonth(m),
                  value: filingStats(filings.filter((r) => r.state === state && r.month === m)).filings,
                }))}
              />
            </Card>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card title="Filings by case type">
            {byCaseType.length === 0 && <p className="text-sm text-muted">Nothing matches these filters.</p>}
            <ul className="flex flex-col gap-3 text-sm">
              {byCaseType.map((t) => (
                <li key={t.type} className="grid grid-cols-[8rem_1fr_3.5rem] items-center gap-3">
                  <span>{t.type}</span>
                  <span className="h-2.5 rounded-full bg-sunken">
                    <span className="block h-full rounded-full bg-accent" style={{ width: `${(100 * t.filings) / largest}%` }} />
                  </span>
                  <span className="text-right tabular-nums">{num(t.filings)}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card title="Filings by court or county">
            <DataTable
              rows={byCourt}
              rowKey={(r) => r.court}
              columns={[
                { header: "Court or county", cell: (r) => r.court },
                { header: "State", cell: (r) => r.state },
                { header: "Filings", cell: (r) => num(r.filings), align: "right" },
                { header: "Rejection rate", cell: (r) => percent(r.rejectionRate), align: "right" },
              ]}
            />
          </Card>
        </div>

        <Card title="Recent filings matching state, court, case type and status">
          <DataTable
            rows={recent.filter((r) => matches(r, filters, ["state", "court", "case_type", "status"]))}
            rowKey={(r) => r.filing_id}
            columns={[
              { header: "Filing", cell: (r) => <span className="font-medium">{r.filing_id}</span> },
              { header: "Submitted", cell: (r) => r.submitted },
              { header: "State", cell: (r) => r.state },
              { header: "Court", cell: (r) => r.court },
              { header: "Case type", cell: (r) => r.case_type },
              { header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
            ]}
          />
        </Card>
      </div>
    </>
  );
}
