"use client";

import { Button } from "@hospitalos/ui";
import { Filter, PanelRightOpen, Plus, Sparkles } from "lucide-react";
import { useState } from "react";

import type { ModuleConfig } from "../data/mock-data";
import { MapPlaceholder } from "./specialized-widgets";
import {
  ActivityFeed,
  AiRecommendationPanel,
  CalendarCard,
  DataTable,
  Drawer,
  EmptyState,
  ErrorState,
  FileUploadCard,
  KpiGrid,
  Modal,
  PageHeader,
  WorkflowRail
} from "./ui";
import { ChartPanel } from "./charts";

interface ModulePageProps {
  readonly config: ModuleConfig;
}

export function ModulePage({ config }: ModulePageProps) {
  return (
    <div className="space-y-6">
      <PageHeader
        actions={<ModuleActions config={config} />}
        description={config.description}
        eyebrow={config.eyebrow}
        title={config.title}
      />
      <KpiGrid metrics={config.kpis} />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(360px,0.6fr)]">
        <ChartPanel
          data={config.chart}
          description="Operational load, AI-predicted pressure, and SLA risk over the active planning window."
          title={`${config.title} operating trend`}
        />
        <AiRecommendationPanel recommendations={config.ai} />
      </div>
      {config.id === "ambulances" ? <MapPlaceholder /> : null}
      <WorkflowRail steps={config.workflow} />
      <DataTable columns={config.table.columns} rows={config.table.rows} title={config.table.title} />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,0.6fr)]">
        <ActivityFeed items={config.activity} />
        <div className="space-y-6">
          <FileUploadCard />
          <CalendarCard />
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <EmptyState {...config.emptyState} />
        <ErrorState />
      </div>
    </div>
  );
}

function ModuleActions({ config }: { readonly config: ModuleConfig }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setModalOpen(true)} variant="outline">
        <Filter aria-hidden="true" className="size-4" />
        Filters
      </Button>
      <Button onClick={() => setDrawerOpen(true)} variant="outline">
        <PanelRightOpen aria-hidden="true" className="size-4" />
        Details
      </Button>
      <Button>
        <Plus aria-hidden="true" className="size-4" />
        New workflow
      </Button>

      <Modal
        onClose={() => {
          setModalOpen(false);
        }}
        open={modalOpen}
        title={`${config.title} filters`}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {["Critical only", "AI recommended", "Needs human review", "SLA at risk"].map((filter) => (
            <label className="flex items-center gap-3 rounded-[8px] border border-[var(--hos-color-border)] p-3 text-sm font-medium" key={filter}>
              <input className="size-4" type="checkbox" defaultChecked={filter === "AI recommended"} />
              {filter}
            </label>
          ))}
        </div>
      </Modal>

      <Drawer
        onClose={() => {
          setDrawerOpen(false);
        }}
        open={drawerOpen}
        title={`${config.title} detail panel`}
      >
        <div className="space-y-4">
          <div className="rounded-[8px] border border-[var(--hos-color-border)] bg-slate-50 p-4 dark:bg-slate-900/60">
            <Sparkles aria-hidden="true" className="size-5 text-blue-600 dark:text-blue-300" />
            <h3 className="mt-3 font-semibold text-[var(--hos-color-text)]">AI summary</h3>
            <p className="mt-2 text-sm leading-6 text-[var(--hos-color-text-muted)]">
              {config.ai[0]?.recommendation}
            </p>
          </div>
          {config.workflow.map((step, index) => (
            <div className="rounded-[8px] border border-[var(--hos-color-border)] p-4" key={step}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--hos-color-text-muted)]">
                Protocol {index + 1}
              </p>
              <p className="mt-2 font-semibold text-[var(--hos-color-text)]">{step}</p>
            </div>
          ))}
        </div>
      </Drawer>
    </>
  );
}
