import { Card } from "./Card";

type Props = {
  label: string;
  value: string;
  note?: string;
  /** Pass the month-over-month change to color the note green or red. */
  trend?: number;
};

export function StatCard({ label, value, note, trend }: Props) {
  const tone = !trend ? "text-muted" : trend > 0 ? "text-success-text" : "text-danger-text";
  return (
    <Card className="!p-4">
      <p className="text-[13px] text-secondary">{label}</p>
      <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">{value}</p>
      {note && <p className={`mt-1 text-xs ${tone}`}>{note}</p>}
    </Card>
  );
}
