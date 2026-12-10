const TONES: Record<string, string> = {
  Accepted: "bg-success-bg text-success-text",
  Pending: "bg-warning-bg text-warning-text",
  Rejected: "bg-danger-bg text-danger-text",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${TONES[status] ?? "bg-sunken text-secondary"}`}>
      {status}
    </span>
  );
}
