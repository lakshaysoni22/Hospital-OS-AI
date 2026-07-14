"use client";

import { Button } from "@hospitalos/ui";
import { AlertTriangle, Command, RadioTower, Route, ShieldCheck } from "lucide-react";

import { aiRecommendations, commandSignals, departmentLoad, timeline } from "../data/mock-data";
import { ChartPanel } from "./charts";
import { ActivityFeed, AiRecommendationPanel, KpiGrid, PageHeader, StatusPill, SurfaceCard } from "./ui";

const commandKpis = [
  { label: "Active incidents", value: "7", delta: "3 critical", tone: "rose", trend: [2, 3, 3, 5, 4, 7, 7] },
  { label: "Closed loops", value: "42", delta: "+18 today", tone: "emerald", trend: [12, 18, 24, 27, 31, 38, 42] },
  { label: "Median response", value: "03m", delta: "-2m", tone: "cyan", trend: [8, 7, 6, 5, 4, 3, 3] },
  { label: "Policy pass", value: "99.1%", delta: "0 overrides", tone: "violet", trend: [94, 95, 96, 97, 98, 99, 99] }
] as const;

export function CommandCenterPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        actions={
          <>
            <Button variant="outline">
              <Route aria-hidden="true" className="size-4" />
              Optimize routing
            </Button>
            <Button>
              <Command aria-hidden="true" className="size-4" />
              Open incident room
            </Button>
          </>
        }
        description="A mission-control surface for hospital-wide operational coordination, AI triage, escalation ownership, and closed-loop response."
        eyebrow="Hospital command center"
        title="Live command center"
      />

      <KpiGrid metrics={commandKpis} />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <SurfaceCard className="overflow-hidden bg-slate-950 text-white">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100/70">Command wall</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[0]">Active operating picture</h2>
            </div>
            <StatusPill status="Live" tone="emerald" />
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {commandSignals.map((signal) => (
              <article className="rounded-[8px] border border-white/10 bg-white/[0.06] p-4 backdrop-blur-xl" key={signal.area}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-white">{signal.area}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/64">{signal.action}</p>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white">
                    {signal.load}
                  </span>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-cyan-300" style={{ width: signal.load }} />
                </div>
              </article>
            ))}
          </div>
        </SurfaceCard>

        <SurfaceCard>
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-[8px] bg-rose-500/10 text-rose-700 dark:text-rose-200">
              <AlertTriangle aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h2 className="font-semibold text-[var(--hos-color-text)]">Escalation queue</h2>
              <p className="text-sm text-[var(--hos-color-text-muted)]">Prioritized response ownership.</p>
            </div>
          </div>
          <div className="mt-5 space-y-3">
            {["Stroke pathway CT risk", "ICU respiratory review", "Ambulance bay congestion", "Cold-chain validation"].map((item, index) => (
              <div className="flex items-center justify-between rounded-[8px] border border-[var(--hos-color-border)] bg-slate-50 p-3 dark:bg-slate-900/60" key={item}>
                <span className="text-sm font-semibold text-[var(--hos-color-text)]">{item}</span>
                <StatusPill status={index < 2 ? "Now" : "Watch"} tone={index < 2 ? "rose" : "amber"} />
              </div>
            ))}
          </div>
        </SurfaceCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,0.7fr)]">
        <ChartPanel data={departmentLoad} description="Operational pressure by department, ranked for intervention priority." title="Pressure map" variant="bar" />
        <AiRecommendationPanel recommendations={aiRecommendations} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.7fr)_minmax(0,0.45fr)]">
        <ActivityFeed items={timeline} title="Command timeline" />
        <SurfaceCard>
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-[8px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-200">
              <ShieldCheck aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h2 className="font-semibold text-[var(--hos-color-text)]">Governance guardrails</h2>
              <p className="text-sm text-[var(--hos-color-text-muted)]">Escalations require auditable action paths.</p>
            </div>
          </div>
          <div className="mt-5 space-y-3 text-sm text-[var(--hos-color-text-muted)]">
            <p>AI can recommend and prepare workflows for approval.</p>
            <p>Clinical actions remain role-bound with traceable ownership.</p>
            <p>Every agent handoff is stored in the audit stream.</p>
          </div>
          <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-200">
            <RadioTower aria-hidden="true" className="size-4" />
            Policy engine healthy
          </div>
        </SurfaceCard>
      </div>
    </div>
  );
}
