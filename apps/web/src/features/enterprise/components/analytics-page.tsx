"use client";

import { Button } from "@hospitalos/ui";
import { Download, LineChart, SlidersHorizontal } from "lucide-react";

import { departmentLoad, executiveKpis, occupancyTrend, timeline } from "../data/mock-data";
import { ChartPanel } from "./charts";
import { ActivityFeed, KpiGrid, PageHeader, SurfaceCard } from "./ui";
import { InsightBriefs } from "./specialized-widgets";

export function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        actions={
          <>
            <Button variant="outline">
              <SlidersHorizontal aria-hidden="true" className="size-4" />
              Segment
            </Button>
            <Button>
              <Download aria-hidden="true" className="size-4" />
              Export analytics
            </Button>
          </>
        }
        description="A predictive analytics workspace for capacity, access, utilization, quality, revenue, and AI model performance."
        eyebrow="Analytics"
        title="Operational analytics"
      />

      <KpiGrid metrics={executiveKpis} />
      <InsightBriefs />
      <div className="grid gap-6 xl:grid-cols-2">
        <ChartPanel data={occupancyTrend} description="Network utilization against forecasted pressure." title="Capacity trend" />
        <ChartPanel data={departmentLoad} description="Department throughput and predicted bottlenecks." title="Load distribution" variant="bar" />
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.7fr)_minmax(0,0.5fr)]">
        <ActivityFeed items={timeline} title="Analytics activity" />
        <SurfaceCard>
          <LineChart aria-hidden="true" className="size-6 text-blue-600 dark:text-blue-300" />
          <h2 className="mt-4 font-semibold text-[var(--hos-color-text)]">Model quality</h2>
          <p className="mt-2 text-sm leading-6 text-[var(--hos-color-text-muted)]">
            Forecasts are evaluated against observed capacity every 15 minutes with drift checks and governance review queues.
          </p>
          <div className="mt-5 space-y-3">
            {["Capacity model", "Ambulance ETA", "Revenue risk", "Nurse workload"].map((model) => (
              <div className="flex items-center justify-between rounded-[8px] border border-[var(--hos-color-border)] p-3" key={model}>
                <span className="text-sm font-medium">{model}</span>
                <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-200">Healthy</span>
              </div>
            ))}
          </div>
        </SurfaceCard>
      </div>
    </div>
  );
}
