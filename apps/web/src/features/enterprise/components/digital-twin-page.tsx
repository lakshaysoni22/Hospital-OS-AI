"use client";

import { Button } from "@hospitalos/ui";
import { PanelRight, ThermometerSun } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { useState } from "react";

import { SignatureDigitalTwinCanvas } from "../../digital-twin/components/signature-digital-twin-canvas";
import { aiRecommendations } from "../data/mock-data";
import { AiRecommendationPanel, KpiGrid, PageHeader, StatusPill, SurfaceCard } from "./ui";

const twinKpis = [
  { label: "Live occupancy", value: "86%", delta: "2% above plan", tone: "amber", trend: [72, 76, 81, 84, 86, 87, 86] },
  { label: "Available beds", value: "42", delta: "12 critical care", tone: "blue", trend: [58, 52, 49, 46, 45, 43, 42] },
  { label: "Heat alerts", value: "5", delta: "2 urgent", tone: "rose", trend: [1, 2, 2, 3, 4, 5, 5] },
  { label: "AI actions", value: "18", delta: "9 approved", tone: "emerald", trend: [4, 7, 9, 12, 14, 16, 18] }
] as const;

export function DigitalTwinPage() {
  const [heatmapEnabled, setHeatmapEnabled] = useState(true);
  const reducedMotion = useReducedMotion();

  return (
    <div className="space-y-6">
      <PageHeader
        actions={
          <>
            <Button onClick={() => setHeatmapEnabled((current) => !current)} variant="outline">
              <ThermometerSun aria-hidden="true" className="size-4" />
              {heatmapEnabled ? "Hide heatmap" : "Show heatmap"}
            </Button>
            <Button>
              <PanelRight aria-hidden="true" className="size-4" />
              Publish plan
            </Button>
          </>
        }
        description="Interactive frontend visualization of floors, rooms, beds, ICU, operating theatres, emergency intake, ambulance arrivals, occupancy, and AI recommendations."
        eyebrow="Interactive digital twin"
        title="AI Digital Hospital Twin"
      />

      <KpiGrid metrics={twinKpis} />

      <div className="grid gap-6">
        <SurfaceCard className="overflow-hidden p-0">
          <div className="flex flex-col gap-4 border-b border-[var(--hos-color-border)] p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-semibold text-[var(--hos-color-text)]">Live AI hospital campus</h2>
              <p className="mt-1 text-sm text-[var(--hos-color-text-muted)]">
                Hover ICU, Emergency, OT, OPD, Laboratory, or Radiology to inspect operational state.
              </p>
            </div>
            <StatusPill status={heatmapEnabled ? "AI layer online" : "AI layer muted"} tone={heatmapEnabled ? "emerald" : "slate"} />
          </div>
          <SignatureDigitalTwinCanvas
            active
            className="relative min-h-[760px] overflow-hidden bg-slate-950 text-white"
            reducedMotion={Boolean(reducedMotion) || !heatmapEnabled}
            variant="page"
          />
        </SurfaceCard>
      </div>

      <AiRecommendationPanel recommendations={aiRecommendations} />
    </div>
  );
}
