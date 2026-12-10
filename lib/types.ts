export type Row = Record<string, string>;

export type MonthlyRow = Record<
  | "month" | "paying_accounts" | "new_accounts" | "cancelled_accounts" | "attorney_seats" | "active_users"
  | "filings" | "rejected" | "total_filings" | "mrr_usd" | "support_tickets",
  string
>;
export type AccountRow = Record<"month" | "state" | "plan" | "accounts" | "active_users" | "mrr_usd", string>;
export type CubeRow = Record<"month" | "state" | "court" | "case_type" | "plan" | "status" | "filings", string>;
export type RecentRow = Record<"filing_id" | "submitted" | "firm" | "court" | "case_type" | "status" | "state", string>;
export type PlanRow = Record<"plan" | "accounts", string>;
export type CaliforniaRow = Record<"county" | "signups" | "filed", string>;

export type Dataset = {
  monthly: MonthlyRow[];
  accounts: AccountRow[];
  cube: CubeRow[];
  recent: RecentRow[];
  plans: PlanRow[];
  california: CaliforniaRow[];
};

export type Filters = {
  state: string;
  from: string;
  to: string;
  court: string;
  case_type: string;
  plan: string;
  status: string;
};
