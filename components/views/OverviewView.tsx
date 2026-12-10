import { TrendChart } from "@/components/charts/TrendChart";
import { Card } from "@/components/ui/Card";
import { DataTable } from "@/components/ui/DataTable";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCard } from "@/components/ui/StatCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { longMonth, money, num, percent, shortMonth, signed } from "@/lib/format";
import { latestMonth } from "@/lib/metrics";
import type { Dataset, MonthlyRow } from "@/lib/types";

const DEFINITIONS = [
  ["Paying accounts, plan mix", "Accounts with an active paid subscription at month end", "Billing system"],
  ["Active users", "People who submitted at least one filing in the last 30 days", "Application database"],
  ["Filings and recent filings", "Submissions sent to a court, counted once, with resubmissions tracked separately", "Application database"],
  ["Rejection rate", "Rejected as a share of submitted, split by court rejection and system failure", "Court responses and error logs"],
  ["Monthly recurring revenue", "Active subscriptions per month, annual plans divided by 12, per-filing fees excluded", "Billing system"],
  ["Support tickets", "Customer requests opened in the month", "Support inbox and site forms"],
  ["California early access", "Sign-ups by county, and those with a first filing", "Sign-up records"],
];

export function OverviewView({ data }: { data: Dataset }) {
  const latest = latestMonth(data.monthly);
  const series = (key: keyof MonthlyRow) => data.monthly.map((m) => ({ label: shortMonth(m.month), value: Number(m[key]) }));
  const vs = (v: number, format?: (n: number) => string) => `${signed(v, format)} vs prior month`;

  return (
    <>
      <PageHeader title="Business dashboard">
        {longMonth(latest.month)} (latest sample month): {num(latest.payingAccounts)} paying accounts and {num(latest.filings)} filings.
      </PageHeader>
      <div className="flex flex-col gap-5 p-4 md:p-6">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-4">
          <StatCard label="Paying accounts" value={num(latest.payingAccounts)} note={vs(latest.change.payingAccounts)} trend={latest.change.payingAccounts} />
          <StatCard label="Active users (filed in last 30 days)" value={num(latest.activeUsers)} note={vs(latest.change.activeUsers)} trend={latest.change.activeUsers} />
          <StatCard label="Filings this month" value={num(latest.filings)} note={vs(latest.change.filings)} trend={latest.change.filings} />
          <StatCard label="Total filings, all time" value={num(latest.totalFilings)} note="Since first filing" />
          <StatCard label="Monthly recurring revenue" value={money(latest.mrr)} note={vs(latest.change.mrr, money)} trend={latest.change.mrr} />
          <StatCard label="Rejection rate" value={percent(latest.rejectionRate)} note="Rejected share of the month's filings" />
          <StatCard label="Support tickets this month" value={num(latest.supportTickets)} note="All channels" />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card title="Filings per month">
            <TrendChart name="Filings" data={series("filings")} />
          </Card>
          <Card title="Paying accounts">
            <TrendChart name="Paying accounts" type="line" data={series("paying_accounts")} />
          </Card>
          <Card title="Monthly recurring revenue">
            <TrendChart name="Revenue" type="line" currency data={series("mrr_usd")} />
          </Card>
          <Card title="Accounts by plan">
            <TrendChart name="Accounts" data={data.plans.map((p) => ({ label: p.plan, value: Number(p.accounts) }))} />
          </Card>
        </div>

        <Card title="Recent filings">
          <DataTable
            rows={data.recent}
            rowKey={(r) => r.filing_id}
            columns={[
              { header: "Filing", cell: (r) => <span className="font-medium">{r.filing_id}</span> },
              { header: "Submitted", cell: (r) => r.submitted },
              { header: "Firm", cell: (r) => r.firm },
              { header: "State", cell: (r) => r.state },
              { header: "Court", cell: (r) => r.court },
              { header: "Case type", cell: (r) => r.case_type },
              { header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
            ]}
          />
        </Card>

        <Card title="California early access">
          <DataTable
            rows={data.california}
            rowKey={(r) => r.county}
            columns={[
              { header: "County", cell: (r) => r.county },
              { header: "Early-access sign-ups", cell: (r) => r.signups, align: "right" },
              { header: "Completed a first filing", cell: (r) => r.filed, align: "right" },
            ]}
          />
        </Card>

        <Card title="What we need from the dev team to make this real">
          <DataTable
            rows={DEFINITIONS}
            rowKey={(r) => r[0]}
            columns={[
              { header: "Number", cell: (r) => <span className="font-medium">{r[0]}</span> },
              { header: "Proposed definition", cell: (r) => r[1] },
              { header: "Likely source (to confirm)", cell: (r) => r[2] },
            ]}
          />
          <h3 className="mt-5 text-base font-semibold">Decisions for the CEO</h3>
          <p className="mt-1 text-sm text-secondary">
            Who can see revenue figures? Is a daily refresh enough? Which numbers are needed for the first version?
          </p>
        </Card>
      </div>
    </>
  );
}
