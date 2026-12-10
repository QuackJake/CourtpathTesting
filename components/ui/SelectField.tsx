type Props = {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
};

export const controlClass =
  "h-10 rounded-control border border-border-strong bg-surface px-3 text-sm text-text outline-none focus:border-accent focus:ring-3 focus:ring-accent/20";

export function SelectField({ label, value, options, onChange }: Props) {
  return (
    <label className="flex flex-col gap-1 text-xs font-medium text-secondary">
      {label}
      <select className={controlClass} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
