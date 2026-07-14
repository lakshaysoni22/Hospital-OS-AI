"use client";

import { cn } from "@hospitalos/ui";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

import type { ChartDatum, StatusTone } from "../data/mock-data";

const chartColors: Record<StatusTone, string> = {
  amber: "#d97706",
  blue: "#2563eb",
  cyan: "#0891b2",
  emerald: "#059669",
  rose: "#e11d48",
  slate: "#64748b",
  violet: "#7c3aed"
};

interface SparklineProps {
  readonly data: readonly number[];
  readonly tone: StatusTone;
}

export function Sparkline({ data, tone }: SparklineProps) {
  const chartData = data.map((value, index) => ({ index, value }));
  const color = chartColors[tone];

  return (
    <div aria-hidden="true" className="h-12 w-full">
      <ResponsiveContainer height="100%" width="100%">
        <LineChart data={chartData}>
          <Line
            dataKey="value"
            dot={false}
            isAnimationActive
            animationDuration={900}
            stroke={color}
            strokeLinecap="round"
            strokeWidth={2.2}
            type="monotone"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

interface ChartPanelProps {
  readonly data: readonly ChartDatum[];
  readonly description: string;
  readonly title: string;
  readonly variant?: "area" | "bar";
}

export function ChartPanel({ data, description, title, variant = "area" }: ChartPanelProps) {
  return (
    <motion.section
      className="hos-premium-surface rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] p-5 shadow-[0_18px_55px_rgba(15,23,42,0.08)] backdrop-blur-xl"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -2 }}
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-[var(--hos-color-text)]">{title}</h2>
          <p className="mt-1 text-sm leading-6 text-[var(--hos-color-text-muted)]">{description}</p>
        </div>
        <span className="rounded-full border border-emerald-300/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-200">
          Live forecast
        </span>
      </div>
      <div className="mt-5 h-[280px] rounded-[8px] border border-[var(--hos-color-border)] bg-slate-50/55 p-3 dark:bg-slate-950/20">
        <ResponsiveContainer height="100%" width="100%">
          {variant === "bar" ? (
            <BarChart data={data}>
              <defs>
                <linearGradient id="hospitalos-bar-actual" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.95} />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity={0.85} />
                </linearGradient>
                <linearGradient id="hospitalos-bar-predicted" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.62} />
                  <stop offset="100%" stopColor="#64748b" stopOpacity={0.34} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(148,163,184,0.22)" strokeDasharray="3 3" vertical={false} />
              <XAxis axisLine={false} dataKey="label" tickLine={false} tick={{ fill: "var(--hos-color-text-muted)", fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--hos-color-text-muted)", fontSize: 12 }} width={32} />
              <Tooltip content={<TooltipCard />} cursor={{ fill: "rgba(37,99,235,0.08)" }} />
              <Bar animationDuration={1000} dataKey="value" fill="url(#hospitalos-bar-actual)" name="Actual" radius={[4, 4, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`${entry.label}-${index}`} opacity={0.86 + index * 0.02} />
                ))}
              </Bar>
              <Bar animationDuration={1100} dataKey="predicted" fill="url(#hospitalos-bar-predicted)" name="Predicted" radius={[4, 4, 0, 0]} />
            </BarChart>
          ) : (
            <AreaChart data={data}>
              <defs>
                <linearGradient id="hospitalos-actual" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.32} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="hospitalos-predicted" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(148,163,184,0.22)" strokeDasharray="3 3" vertical={false} />
              <XAxis axisLine={false} dataKey="label" tickLine={false} tick={{ fill: "var(--hos-color-text-muted)", fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "var(--hos-color-text-muted)", fontSize: 12 }} width={32} />
              <Tooltip content={<TooltipCard />} />
              <Area
                animationDuration={1100}
                dataKey="predicted"
                fill="url(#hospitalos-predicted)"
                name="Predicted"
                stroke="#7c3aed"
                strokeDasharray="5 5"
                strokeWidth={2}
                type="monotone"
              />
              <Area
                animationDuration={950}
                dataKey="value"
                fill="url(#hospitalos-actual)"
                name="Actual"
                stroke="#2563eb"
                strokeWidth={2.5}
                type="monotone"
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
    </motion.section>
  );
}

function TooltipCard(props: {
  readonly active?: boolean;
  readonly label?: string;
  readonly payload?: readonly {
    readonly color?: string;
    readonly name?: string;
    readonly value?: number;
  }[];
}) {
  if (!props.active || !props.payload?.length) {
    return null;
  }

  return (
    <div className="rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] p-3 text-sm shadow-[0_20px_70px_rgba(15,23,42,0.18)] backdrop-blur-xl">
      <p className="font-semibold text-[var(--hos-color-text)]">{props.label}</p>
      <div className="mt-2 space-y-1">
        {props.payload.map((entry) => (
          <div className="flex items-center gap-2" key={entry.name}>
            <span
              className="size-2 rounded-full"
              style={{ backgroundColor: entry.color ?? "#2563eb" }}
            />
            <span className="text-[var(--hos-color-text-muted)]">{entry.name}</span>
            <span className="font-semibold text-[var(--hos-color-text)]">{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface HeatBarProps {
  readonly value: number;
  readonly tone?: StatusTone;
}

export function HeatBar({ value, tone = "blue" }: HeatBarProps) {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
      <div
        className={cn("h-full rounded-full transition-all", {
          "bg-amber-500": tone === "amber",
          "bg-blue-600": tone === "blue",
          "bg-cyan-600": tone === "cyan",
          "bg-emerald-600": tone === "emerald",
          "bg-rose-600": tone === "rose",
          "bg-slate-500": tone === "slate",
          "bg-violet-600": tone === "violet"
        })}
        style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }}
      />
    </div>
  );
}
