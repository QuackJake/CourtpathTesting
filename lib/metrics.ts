import type { AccountRow, CubeRow, Filters, MonthlyRow } from "./types";

const sum = <T>(rows: T[], value: (row: T) => number) => rows.reduce((total, row) => total + value(row), 0);
export const unique = <T>(values: T[]) => [...new Set(values)];

export function latestMonth(monthly: MonthlyRow[]) {
  const now = monthly[monthly.length - 1];
  const prior = monthly[monthly.length - 2];
  const change = (key: keyof MonthlyRow) => Number(now[key]) - Number(prior[key]);
  return {
    month: now.month,
    payingAccounts: Number(now.paying_accounts),
    activeUsers: Number(now.active_users),
    filings: Number(now.filings),
    totalFilings: Number(now.total_filings),
    mrr: Number(now.mrr_usd),
    supportTickets: Number(now.support_tickets),
    rejectionRate: Number(now.rejected) / Number(now.filings),
    change: {
      payingAccounts: change("paying_accounts"),
      activeUsers: change("active_users"),
      filings: change("filings"),
      mrr: change("mrr_usd"),
    },
  };
}

type FilterKey = "state" | "court" | "case_type" | "status" | "plan";

export function matches(row: Partial<Record<FilterKey, string>>, filters: Filters, keys: FilterKey[]) {
  return keys.every((key) => !filters[key] || row[key] === filters[key]);
}

export const filterFilings = (cube: CubeRow[], filters: Filters) =>
  cube.filter(
    (r) => r.month >= filters.from && r.month <= filters.to && matches(r, filters, ["state", "court", "case_type", "status", "plan"]),
  );

/** Accounts, users and revenue are point-in-time: they follow state, plan and the "To" month. */
export function accountTotals(accounts: AccountRow[], filters: Filters, state?: string) {
  const rows = accounts.filter(
    (r) => r.month === filters.to && filters.from <= filters.to && matches(r, filters, ["state", "plan"]) && (!state || r.state === state),
  );
  return {
    accounts: sum(rows, (r) => Number(r.accounts)),
    activeUsers: sum(rows, (r) => Number(r.active_users)),
    mrr: sum(rows, (r) => Number(r.mrr_usd)),
  };
}

export function filingStats(rows: CubeRow[]) {
  const filings = sum(rows, (r) => Number(r.filings));
  const rejected = sum(rows, (r) => (r.status === "Rejected" ? Number(r.filings) : 0));
  return { filings, rejectionRate: filings ? rejected / filings : null };
}
