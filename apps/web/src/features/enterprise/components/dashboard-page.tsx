"use client";

import { Button } from "@hospitalos/ui";
import { ArrowUpRight, BrainCircuit, Download, RadioTower } from "lucide-react";

import {
  aiRecommendations,
  commandSignals,
  departmentLoad,
  executiveKpis,
  occupancyTrend,
  timeline
} from "../data/mock-data";
import { useHospitalPulse } from "../hooks/use-hospital-pulse";
import { ChartPanel } from "./charts";
import { AiRecommendationPanel, ActivityFeed, KpiGrid, PageHeader, SkeletonCard, StatusPill, SurfaceCard } from "./ui";

export function DashboardPage() {
  const pulse = useHospitalPulse();

  return (
    <div className="space-y-6">
      <PageHeader
        actions={
          <>
            <Button variant="outline">
              <Download aria-hidden="true" className="size-4" />
              Export brief
            </Button>
            <Button>
              <BrainCircuit aria-hidden="true" className="size-4" />
              Run morning huddle
            </Button>
          </>
        }
        description="A live executive view of capacity, safety, access, revenue, and AI-guided operating actions across the hospital."
        eyebrow="Executive dashboard"
        title="Hospital command intelligence"
      />

      <KpiGrid metrics={executiveKpis} />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(380px,0.65fr)]">
        <ChartPanel
          data={occupancyTrend}
          description="Live occupancy compared with AI forecast for the current command window."
          title="Network occupancy forecast"
        />
        <SurfaceCard className="bg-[linear-gradient(135deg,rgba(37,99,235,0.10),rgba(5,150,105,0.08)),var(--hos-color-surface)]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-[var(--hos-color-text)]">Operating pulse</h2>
              <p className="mt-1 text-sm text-[var(--hos-color-text-muted)]">
                {pulse.data ? `Updated ${pulse.data.updatedAt}` : "Loading live pulse"}
              </p>
            </div>
            <StatusPill status={pulse.isFetching ? "Refreshing" : "Live"} tone={pulse.isFetching ? "amber" : "emerald"} />
          </div>
          {pulse.isLoading ? (
            <div className="mt-5">
              <SkeletonCard />
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              {(pulse.data?.commandSignals ?? commandSignals).map((signal) => (
                <article className="rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] p-4 backdrop-blur-xl" key={signal.area}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-[var(--hos-color-text)]">{signal.area}</h3>
                      <p className="mt-1 text-sm leading-6 text-[var(--hos-color-text-muted)]">{signal.action}</p>
                    </div>
                    <StatusPill status={signal.load} tone={signal.tone} />
                  </div>
                </article>
              ))}
            </div>
          )}
        </SurfaceCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,0.8fr)]">
        <ChartPanel
          data={departmentLoad}
          description="Department-level demand pressure and predicted throughput bottlenecks."
          title="Department load"
          variant="bar"
        />
        <AiRecommendationPanel recommendations={aiRecommendations} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.75fr)_minmax(0,0.45fr)]">
        <ActivityFeed items={timeline} title="Executive activity feed" />
        <SurfaceCard>
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-[8px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-200">
              <RadioTower aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h2 className="font-semibold text-[var(--hos-color-text)]">Command readiness</h2>
              <p className="text-sm text-[var(--hos-color-text-muted)]">All critical integrations reporting.</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3">
            {["EHR signal graph", "ADT stream", "Payer clearinghouse", "Device telemetry"].map((item) => (
              <div className="flex items-center justify-between rounded-[8px] border border-[var(--hos-color-border)] bg-slate-50 px-4 py-3 dark:bg-slate-900/60" key={item}>
                <span className="text-sm font-medium text-[var(--hos-color-text)]">{item}</span>
                <span className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-200">
                  Online
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </span>
              </div>
            ))}
          </div>
        </SurfaceCard>
      </div>
    </div>
  );
}
