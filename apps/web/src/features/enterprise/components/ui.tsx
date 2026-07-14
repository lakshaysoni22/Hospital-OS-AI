"use client";

import { Button, cn } from "@hospitalos/ui";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpDown,
  CheckCircle2,
  ChevronRight,
  File,
  FileText,
  Layers3,
  Loader2,
  Search,
  Sparkles,
  UploadCloud,
  X
} from "lucide-react";
import { useRef, useState } from "react";

import type {
  ActivityItem,
  AiRecommendation,
  KpiMetric,
  StatusTone,
  TableColumn,
  TableRecord
} from "../data/mock-data";
import { HeatBar, Sparkline } from "./charts";

export const toneClasses: Record<StatusTone, string> = {
  amber: "border-amber-300/40 bg-amber-500/10 text-amber-700 dark:text-amber-200",
  blue: "border-blue-300/40 bg-blue-500/10 text-blue-700 dark:text-blue-200",
  cyan: "border-cyan-300/40 bg-cyan-500/10 text-cyan-700 dark:text-cyan-200",
  emerald: "border-emerald-300/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-200",
  rose: "border-rose-300/40 bg-rose-500/10 text-rose-700 dark:text-rose-200",
  slate: "border-slate-300/40 bg-slate-500/10 text-slate-700 dark:text-slate-200",
  violet: "border-violet-300/40 bg-violet-500/10 text-violet-700 dark:text-violet-200"
};

export function PageHeader({
  actions,
  description,
  eyebrow,
  title
}: {
  readonly actions?: React.ReactNode;
  readonly description: string;
  readonly eyebrow: string;
  readonly title: string;
}) {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--hos-color-text-muted)]">
          {eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[0] text-[var(--hos-color-text)] sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-base leading-7 text-[var(--hos-color-text-muted)]">{description}</p>
      </div>
      {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
    </div>
  );
}

export function SurfaceCard({
  children,
  className
}: {
  readonly children: React.ReactNode;
  readonly className?: string;
}) {
  return (
    <section
      className={cn(
        "hos-premium-surface rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] p-5 shadow-[0_18px_55px_rgba(15,23,42,0.08)] backdrop-blur-xl",
        className
      )}
    >
      {children}
    </section>
  );
}

export function StatusPill({ status, tone }: { readonly status: string; readonly tone: StatusTone }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold shadow-sm", toneClasses[tone])}>
      <span
        aria-hidden="true"
        className={cn("size-1.5 rounded-full", {
          "bg-amber-500": tone === "amber",
          "bg-blue-600": tone === "blue",
          "bg-cyan-600": tone === "cyan",
          "bg-emerald-600": tone === "emerald",
          "bg-rose-600": tone === "rose",
          "bg-slate-500": tone === "slate",
          "bg-violet-600": tone === "violet"
        })}
      />
      {status}
    </span>
  );
}

export function KpiGrid({ metrics }: { readonly metrics: readonly KpiMetric[] }) {
  return (
    <motion.div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}>
      {metrics.map((metric, index) => (
        <KpiCard index={index} key={metric.label} metric={metric} />
      ))}
    </motion.div>
  );
}

export function KpiCard({ index, metric }: { readonly index: number; readonly metric: KpiMetric }) {
  return (
    <motion.article
      className="group hos-premium-surface rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] p-4 shadow-[0_18px_55px_rgba(15,23,42,0.07)] backdrop-blur-xl transition duration-200 hover:shadow-[0_26px_80px_rgba(37,99,235,0.14)]"
      variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ rotateX: 1.6, rotateY: index % 2 === 0 ? -1.4 : 1.4, y: -4 }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-[var(--hos-color-text-muted)]">{metric.label}</p>
          <p className="mt-2 text-3xl font-semibold tracking-[0] text-[var(--hos-color-text)]">
            {metric.value}
          </p>
        </div>
        <StatusPill status={metric.delta} tone={metric.tone} />
      </div>
      <div className="mt-4">
        <Sparkline data={metric.trend} tone={metric.tone} />
      </div>
    </motion.article>
  );
}

export function DataTable({
  columns,
  rows,
  title
}: {
  readonly columns: readonly TableColumn[];
  readonly rows: readonly TableRecord[];
  readonly title: string;
}) {
  return (
    <SurfaceCard className="overflow-hidden p-0">
      <div className="flex flex-col gap-4 border-b border-[var(--hos-color-border)] px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-base font-semibold text-[var(--hos-color-text)]">{title}</h2>
          <p className="mt-1 text-sm text-[var(--hos-color-text-muted)]">Prioritized by AI and policy guardrails.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="relative min-w-[220px] flex-1 lg:flex-none">
            <span className="sr-only">Filter {title}</span>
            <Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--hos-color-text-muted)]" />
            <input
              aria-label={`Filter ${title}`}
              className="h-9 w-full rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] pl-9 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              placeholder="Filter records"
              type="search"
            />
          </label>
          <Button className="h-9 px-3" variant="outline">
            <ArrowUpDown aria-hidden="true" className="size-4" />
            Sort
          </Button>
          <Button className="h-9 px-3" variant="outline">
            <Layers3 aria-hidden="true" className="size-4" />
            Group
          </Button>
          <Button className="h-9 px-3" variant="outline">
            Export
            <FileText aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="sticky top-0 z-10 bg-slate-50/95 text-xs uppercase tracking-[0.12em] text-slate-500 backdrop-blur-xl dark:bg-slate-900/90 dark:text-slate-400">
            <tr>
              {columns.map((column) => (
                <th className="px-5 py-3 font-semibold" key={column.key}>
                  {column.label}
                </th>
              ))}
              <th className="px-5 py-3 text-right font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--hos-color-border)]">
            {rows.map((row, index) => (
              <motion.tr
                animate={{ opacity: 1, y: 0 }}
                className="transition hover:bg-blue-50/55 dark:hover:bg-blue-950/20"
                initial={{ opacity: 0, y: 8 }}
                key={row.id}
                transition={{ delay: index * 0.025, duration: 0.28 }}
              >
                {columns.map((column) => (
                  <td className="px-5 py-4 text-[var(--hos-color-text)]" key={column.key}>
                    {column.key === "status" ? (
                      <StatusPill status={row[column.key]} tone={row.status === "Escalated" ? "rose" : row.status === "In progress" ? "amber" : "emerald"} />
                    ) : column.key === "priority" ? (
                      <span className="font-medium">{row[column.key]}</span>
                    ) : (
                      <span>{row[column.key]}</span>
                    )}
                  </td>
                ))}
                <td className="px-5 py-4 text-right">
                  <button className="inline-flex items-center gap-1 rounded-[6px] px-2 py-1 text-sm font-semibold text-blue-600 transition hover:bg-blue-500/10 dark:text-blue-300">
                    Review
                    <ChevronRight aria-hidden="true" className="size-4" />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-col gap-3 border-t border-[var(--hos-color-border)] px-5 py-4 text-sm text-[var(--hos-color-text-muted)] sm:flex-row sm:items-center sm:justify-between">
        <span>Showing {rows.length} priority records with live row updates enabled.</span>
        <div className="flex items-center gap-2">
          <Button className="h-8 px-3" variant="outline">Previous</Button>
          <span className="rounded-[6px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] px-2.5 py-1 text-xs font-semibold text-[var(--hos-color-text)]">
            Page 1
          </span>
          <Button className="h-8 px-3" variant="outline">Next</Button>
        </div>
      </div>
    </SurfaceCard>
  );
}

export function ActivityFeed({ items, title = "Activity feed" }: { readonly items: readonly ActivityItem[]; readonly title?: string }) {
  return (
    <SurfaceCard>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-[var(--hos-color-text)]">{title}</h2>
        <StatusPill status="Live" tone="emerald" />
      </div>
      <div className="mt-5 space-y-4">
        {items.map((item, index) => (
          <motion.div
            animate={{ opacity: 1, x: 0 }}
            className="relative flex gap-3"
            initial={{ opacity: 0, x: 10 }}
            key={`${item.actor}-${item.time}`}
            transition={{ delay: index * 0.035, duration: 0.28 }}
          >
            {index < items.length - 1 ? (
              <span className="absolute left-[4px] top-5 h-[calc(100%+0.75rem)] w-px bg-[var(--hos-color-border)]" />
            ) : null}
            <span className={cn("relative mt-1 size-2.5 rounded-full shadow-[0_0_18px_currentColor]", {
              "bg-amber-500 text-amber-500": item.tone === "amber",
              "bg-blue-600 text-blue-600": item.tone === "blue",
              "bg-cyan-600 text-cyan-600": item.tone === "cyan",
              "bg-emerald-600 text-emerald-600": item.tone === "emerald",
              "bg-rose-600 text-rose-600": item.tone === "rose",
              "bg-slate-500 text-slate-500": item.tone === "slate",
              "bg-violet-600 text-violet-600": item.tone === "violet"
            })} />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <p className="font-semibold text-[var(--hos-color-text)]">{item.actor}</p>
                <span className="shrink-0 text-xs text-[var(--hos-color-text-muted)]">{item.time}</span>
              </div>
              <p className="mt-1 text-sm leading-6 text-[var(--hos-color-text-muted)]">{item.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </SurfaceCard>
  );
}

export function AiRecommendationPanel({ recommendations }: { readonly recommendations: readonly AiRecommendation[] }) {
  return (
    <SurfaceCard className="hos-aurora-border bg-[linear-gradient(135deg,rgba(37,99,235,0.13),rgba(124,58,237,0.09)),var(--hos-color-surface-elevated)]">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-[8px] border border-blue-300/30 bg-blue-500/10 text-blue-700 shadow-[0_14px_44px_rgba(37,99,235,0.14)] dark:text-blue-200">
            <Sparkles aria-hidden="true" className="size-5" />
          </span>
          <div>
            <h2 className="text-base font-semibold text-[var(--hos-color-text)]">AI recommendations</h2>
            <p className="mt-1 text-sm text-[var(--hos-color-text-muted)]">Ranked by predicted operational impact.</p>
          </div>
        </div>
        <StatusPill status="Governed" tone="emerald" />
      </div>
      <div className="mt-5 space-y-3">
        {recommendations.map((item, index) => (
          <motion.article
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] p-4 shadow-sm backdrop-blur-xl"
            initial={{ opacity: 0, y: 10 }}
            key={item.title}
            transition={{ delay: index * 0.05, duration: 0.32 }}
            whileHover={{ y: -2 }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-[var(--hos-color-text)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--hos-color-text-muted)]">{item.recommendation}</p>
              </div>
              <span className="shrink-0 rounded-full bg-blue-500/10 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:text-blue-200">
                {item.confidence}
              </span>
            </div>
            <div className="mt-3 flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-200">
              <CheckCircle2 aria-hidden="true" className="size-4" />
              {item.impact}
            </div>
          </motion.article>
        ))}
      </div>
    </SurfaceCard>
  );
}

export function WorkflowRail({ steps }: { readonly steps: readonly string[] }) {
  return (
    <SurfaceCard>
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[var(--hos-color-text)]">Workflow</h2>
          <p className="mt-1 text-sm text-[var(--hos-color-text-muted)]">Animated clinical handoff and escalation path.</p>
        </div>
        <StatusPill status="SLA tracked" tone="blue" />
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {steps.map((step, index) => (
          <motion.div
            className="rounded-[8px] border border-[var(--hos-color-border)] bg-slate-50/80 p-4 shadow-sm backdrop-blur-xl dark:bg-slate-900/60"
            key={step}
            whileHover={{ y: -3 }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--hos-color-text-muted)]">
              Step {index + 1}
            </span>
            <p className="mt-2 font-semibold text-[var(--hos-color-text)]">{step}</p>
            <HeatBar tone={index === 0 ? "blue" : index === 1 ? "cyan" : index === 2 ? "amber" : "emerald"} value={70 + index * 7} />
          </motion.div>
        ))}
      </div>
    </SurfaceCard>
  );
}

export function SkeletonCard() {
  return (
    <div className="hos-shimmer rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] p-5 shadow-[0_18px_55px_rgba(15,23,42,0.08)] backdrop-blur-xl">
      <div className="h-4 w-32 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-5 h-8 w-48 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-5 h-28 rounded bg-slate-200 dark:bg-slate-800" />
    </div>
  );
}

export function EmptyState({
  action,
  description,
  title
}: {
  readonly action: string;
  readonly description: string;
  readonly title: string;
}) {
  return (
    <SurfaceCard className="flex min-h-[260px] flex-col items-center justify-center text-center">
      <div className="hos-aurora-border flex size-14 items-center justify-center rounded-[8px] border border-blue-300/40 bg-blue-500/10 text-blue-700 shadow-[0_20px_70px_rgba(37,99,235,0.18)] dark:text-blue-200">
        <FileText aria-hidden="true" className="size-5" />
      </div>
      <h2 className="mt-4 text-lg font-semibold text-[var(--hos-color-text)]">{title}</h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-[var(--hos-color-text-muted)]">{description}</p>
      <Button className="mt-5" variant="outline">
        {action}
        <ArrowRight aria-hidden="true" className="size-4" />
      </Button>
    </SurfaceCard>
  );
}

export function ErrorState() {
  return (
    <SurfaceCard className="hos-aurora-border border-rose-300/40 bg-rose-50/70 dark:bg-rose-950/20">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-[8px] border border-rose-300/40 bg-rose-500/10 text-rose-600 dark:text-rose-300">
          <AlertCircle aria-hidden="true" className="size-5" />
        </span>
        <div>
          <h2 className="font-semibold text-rose-950 dark:text-rose-50">Live feed degraded</h2>
          <p className="mt-1 text-sm leading-6 text-rose-800 dark:text-rose-100/80">
            The frontend keeps the last trusted snapshot visible while backend integrations reconnect.
          </p>
        </div>
      </div>
    </SurfaceCard>
  );
}

export function Modal({
  children,
  onClose,
  open,
  title
}: {
  readonly children: React.ReactNode;
  readonly onClose: () => void;
  readonly open: boolean;
  readonly title: string;
}) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/56 p-4 backdrop-blur-xl" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <motion.div
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="hos-premium-surface w-full max-w-xl rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] shadow-2xl backdrop-blur-2xl"
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
      >
        <div className="flex items-center justify-between border-b border-[var(--hos-color-border)] px-5 py-4">
          <h2 className="font-semibold text-[var(--hos-color-text)]" id="modal-title">{title}</h2>
          <button aria-label="Close modal" className="rounded-[6px] p-1.5 transition hover:bg-slate-100 dark:hover:bg-slate-800" onClick={onClose} type="button">
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </motion.div>
    </div>
  );
}

export function Drawer({
  children,
  onClose,
  open,
  title
}: {
  readonly children: React.ReactNode;
  readonly onClose: () => void;
  readonly open: boolean;
  readonly title: string;
}) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[65] bg-slate-950/40 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
      <motion.aside
        animate={{ x: 0 }}
        className="ml-auto flex h-full w-full max-w-md flex-col border-l border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] shadow-2xl backdrop-blur-2xl"
        initial={{ x: 24 }}
      >
        <div className="flex items-center justify-between border-b border-[var(--hos-color-border)] px-5 py-4">
          <h2 className="font-semibold text-[var(--hos-color-text)]" id="drawer-title">{title}</h2>
          <button aria-label="Close drawer" className="rounded-[6px] p-1.5 transition hover:bg-slate-100 dark:hover:bg-slate-800" onClick={onClose} type="button">
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-5">{children}</div>
      </motion.aside>
    </div>
  );
}

export function FileUploadCard() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("Care pathway bundle.pdf");

  return (
    <SurfaceCard>
      <div className="flex items-start gap-4">
        <div className="hos-aurora-border flex size-11 items-center justify-center rounded-[8px] border border-blue-300/40 bg-blue-500/10 text-blue-700 shadow-[0_14px_44px_rgba(37,99,235,0.14)] dark:text-blue-200">
          <UploadCloud aria-hidden="true" className="size-5" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="font-semibold text-[var(--hos-color-text)]">File upload</h2>
          <p className="mt-1 text-sm leading-6 text-[var(--hos-color-text-muted)]">
            Attach clinical packets, payer files, device logs, or operational PDFs for AI-assisted routing.
          </p>
          <button
            className="hos-shimmer mt-4 flex w-full items-center justify-between rounded-[8px] border border-dashed border-[var(--hos-color-border)] bg-slate-50 px-4 py-4 text-left transition hover:border-blue-400 hover:bg-blue-50 dark:bg-slate-900/60 dark:hover:bg-blue-950/20"
            onClick={() => inputRef.current?.click()}
            type="button"
          >
            <span className="flex min-w-0 items-center gap-3">
              <File aria-hidden="true" className="size-5 shrink-0 text-blue-600 dark:text-blue-300" />
              <span className="min-w-0 truncate text-sm font-medium text-[var(--hos-color-text)]">{fileName}</span>
            </span>
            <span className="text-xs font-semibold text-[var(--hos-color-text-muted)]">Change</span>
          </button>
          <input
            aria-label="Upload clinical attachment"
            className="sr-only"
            onChange={(event) => {
              const nextFile = event.target.files?.[0]?.name;

              if (nextFile) {
                setFileName(nextFile);
              }
            }}
            ref={inputRef}
            type="file"
          />
        </div>
      </div>
    </SurfaceCard>
  );
}

export function CalendarCard() {
  const days = Array.from({ length: 21 }, (_, index) => index + 1);

  return (
    <SurfaceCard>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-[var(--hos-color-text)]">Clinical calendar</h2>
          <p className="mt-1 text-sm text-[var(--hos-color-text-muted)]">OR, rounds, staffing, and discharge cadence.</p>
        </div>
        <StatusPill status="July 2026" tone="blue" />
      </div>
      <div className="mt-5 grid grid-cols-7 gap-2 text-center text-sm">
        {["M", "T", "W", "T", "F", "S", "S"].map((day) => (
          <span className="text-xs font-semibold text-[var(--hos-color-text-muted)]" key={day}>
            {day}
          </span>
        ))}
        {days.map((day) => (
          <motion.button
            className={cn(
              "aspect-square rounded-[8px] border border-[var(--hos-color-border)] text-sm font-semibold transition hover:border-blue-400 hover:bg-blue-500/10",
              day === 14 ? "border-blue-500 bg-blue-500 text-white" : "bg-slate-50 dark:bg-slate-900/60",
              day === 18 || day === 19 ? "border-amber-400/60 bg-amber-500/10 text-amber-700 dark:text-amber-200" : ""
            )}
            key={day}
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
          >
            {day}
          </motion.button>
        ))}
      </div>
    </SurfaceCard>
  );
}

export function ReportViewer() {
  return (
    <SurfaceCard>
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold text-[var(--hos-color-text)]">Report viewer</h2>
          <p className="mt-1 text-sm text-[var(--hos-color-text-muted)]">Executive daily operating report.</p>
        </div>
        <Button className="h-9 px-3" variant="outline">
          Generate
          <Loader2 aria-hidden="true" className="size-4" />
        </Button>
      </div>
      <div className="hos-depth-grid mt-5 space-y-3 rounded-[8px] border border-[var(--hos-color-border)] bg-slate-50/80 p-4 dark:bg-slate-900/60">
        {["Capacity outlook", "Care quality exceptions", "Revenue and payer risk", "AI governance attestations"].map((section, index) => (
          <motion.div className="flex items-center gap-3 rounded-[8px] bg-[var(--hos-color-surface-elevated)] p-3 shadow-sm backdrop-blur-xl" key={section} whileHover={{ x: 3 }}>
            <span className="flex size-7 items-center justify-center rounded-[6px] bg-blue-500/10 text-xs font-semibold text-blue-700 dark:text-blue-200">
              {index + 1}
            </span>
            <span className="font-medium text-[var(--hos-color-text)]">{section}</span>
          </motion.div>
        ))}
      </div>
    </SurfaceCard>
  );
}

export function PdfPreview() {
  return (
    <SurfaceCard>
      <h2 className="font-semibold text-[var(--hos-color-text)]">PDF preview</h2>
      <div className="hos-depth-grid mt-5 rounded-[8px] border border-[var(--hos-color-border)] bg-slate-100 p-4 dark:bg-slate-950">
        <div className="mx-auto min-h-[420px] max-w-[300px] rounded-[6px] bg-white p-6 shadow-2xl">
          <div className="h-4 w-32 rounded bg-slate-900" />
          <div className="mt-6 h-2 rounded bg-slate-200" />
          <div className="mt-2 h-2 w-5/6 rounded bg-slate-200" />
          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="h-20 rounded bg-blue-100" />
            <div className="h-20 rounded bg-emerald-100" />
          </div>
          <div className="mt-8 space-y-2">
            {Array.from({ length: 8 }, (_, index) => (
              <div className="h-2 rounded bg-slate-200" key={index} />
            ))}
          </div>
        </div>
      </div>
    </SurfaceCard>
  );
}
