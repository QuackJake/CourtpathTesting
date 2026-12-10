const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export const num = (v: number) => v.toLocaleString("en-US");
export const money = (v: number) => `$${num(v)}`;
export const percent = (v: number | null) => (v == null ? "—" : `${(v * 100).toFixed(1)}%`);
export const shortMonth = (m: string) => `${MONTHS[Number(m.slice(5)) - 1].slice(0, 3)} ${m.slice(2, 4)}`;
export const longMonth = (m: string) => `${MONTHS[Number(m.slice(5)) - 1]} ${m.slice(0, 4)}`;
export const signed = (v: number, format: (n: number) => string = num) =>
  `${v > 0 ? "+" : v < 0 ? "−" : ""}${format(Math.abs(v))}`;
