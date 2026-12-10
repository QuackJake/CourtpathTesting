"use client";

import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { money, num } from "@/lib/format";

type Props = {
  data: { label: string; value: number }[];
  name: string;
  type?: "bar" | "line";
  currency?: boolean;
};

const AXIS = { tick: { fill: "var(--color-muted)", fontSize: 12 }, tickLine: false, axisLine: false } as const;

export function TrendChart({ data, name, type = "bar", currency = false }: Props) {
  const format = currency ? money : num;
  const shared = (
    <>
      <CartesianGrid vertical={false} stroke="var(--color-border)" />
      <XAxis dataKey="label" {...AXIS} />
      <YAxis {...AXIS} width={56} tickFormatter={format} />
      <Tooltip
        cursor={type === "bar" ? { fill: "var(--color-accent-soft)" } : { stroke: "var(--color-border-strong)" }}
        formatter={(value) => [format(Number(value)), name]}
        contentStyle={{ borderRadius: 8, background: "var(--color-sunken)", borderColor: "var(--color-border-strong)", fontSize: 12 }}
        labelStyle={{ color: "var(--color-text)" }}
        itemStyle={{ color: "var(--color-accent-text)" }}
      />
    </>
  );
  return (
    <div className="h-56" role="img" aria-label={data.map((d) => `${d.label} ${format(d.value)}`).join(", ")}>
      <ResponsiveContainer width="100%" height="100%">
        {type === "bar" ? (
          <BarChart data={data}>
            {shared}
            <Bar dataKey="value" fill="var(--color-accent)" radius={[4, 4, 0, 0]} isAnimationActive={false} />
          </BarChart>
        ) : (
          <LineChart data={data}>
            {shared}
            <Line dataKey="value" stroke="var(--color-accent)" strokeWidth={2} dot={{ r: 3, fill: "var(--color-accent)" }} isAnimationActive={false} />
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
