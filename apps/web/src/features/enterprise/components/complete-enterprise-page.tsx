"use client";

import { Button, cn } from "@hospitalos/ui";
import {
  Activity,
  ArrowUpRight,
  Clock3,
  Download,
  Filter,
  Loader2,
  Plus,
  RadioTower,
  RefreshCw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Zap
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";
import { useState } from "react";

import type { PageBlueprint } from "../data/page-blueprints";
import { AiAvatar } from "./ai-avatar";
import { MapPlaceholder, AgentGrid, AuditStream, ChatInterface, VoiceAssistant } from "./specialized-widgets";
import { ChartPanel } from "./charts";
import {
  ActivityFeed,
  AiRecommendationPanel,
  CalendarCard,
  DataTable,
  EmptyState,
  ErrorState,
  FileUploadCard,
  KpiGrid,
  StatusPill,
  SurfaceCard,
  WorkflowRail,
  toneClasses
} from "./ui";

const SignatureDigitalTwinCanvas = dynamic(
  () =>
    import("../../digital-twin/components/signature-digital-twin-canvas").then(
      (module) => module.SignatureDigitalTwinCanvas
    ),
  {
    loading: () => (
      <div className="flex min-h-[720px] items-center justify-center bg-slate-950 text-sm font-semibold text-white/70">
        Preparing live hospital twin
      </div>
    ),
    ssr: false
  }
);

const tableColumns = [
  { key: "name", label: "Record" },
  { key: "status", label: "Status" },
  { key: "owner", label: "Owner" },
  { key: "priority", label: "Priority" },
  { key: "updated", label: "Updated" }
] as const;

interface CompleteEnterprisePageProps {
  readonly blueprint: PageBlueprint;
}

export function CompleteEnterprisePage({ blueprint }: CompleteEnterprisePageProps) {
  const [loadingPreview, setLoadingPreview] = useState(false);
  const [emptyPreview, setEmptyPreview] = useState(false);
  const [errorPreview, setErrorPreview] = useState(false);
  const reduceMotion = useReducedMotion();
  const Icon = blueprint.icon;

  return (
    <div className="relative space-y-6 pb-24">
      <motion.section
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "hos-aurora-border relative overflow-hidden rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] shadow-[0_28px_100px_rgba(15,23,42,0.12)] backdrop-blur-2xl",
          blueprint.layout === "command" && "bg-[linear-gradient(135deg,rgba(37,99,235,0.12),rgba(8,145,178,0.08)),var(--hos-color-surface)]",
          blueprint.layout === "clinical" && "bg-[linear-gradient(135deg,rgba(16,185,129,0.10),rgba(37,99,235,0.06)),var(--hos-color-surface)]",
          blueprint.layout === "finance" && "bg-[linear-gradient(135deg,rgba(124,58,237,0.10),rgba(14,165,233,0.05)),var(--hos-color-surface)]",
          blueprint.layout === "governance" && "bg-[linear-gradient(135deg,rgba(15,23,42,0.06),rgba(244,63,94,0.06)),var(--hos-color-surface)]"
        )}
        initial={{ opacity: 0, y: 14 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-70 [background-image:linear-gradient(rgba(148,163,184,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.10)_1px,transparent_1px)] [background-size:42px_42px]"
        />
        <motion.div
          animate={reduceMotion ? { x: "0%", opacity: 0 } : { x: ["-20%", "110%"], opacity: [0, 0.7, 0] }}
          aria-hidden="true"
          className="absolute top-0 h-px w-1/3 bg-gradient-to-r from-transparent via-cyan-300 to-transparent"
          transition={reduceMotion ? { duration: 0 } : { duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="grid gap-6 p-5 lg:grid-cols-[minmax(0,1fr)_320px] lg:p-6">
          <div className="relative min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--hos-color-text-muted)]">
              <span>HospitalOS AI</span>
              <span>/</span>
              <span>{blueprint.eyebrow}</span>
            </div>
            <div className="mt-5 flex items-start gap-4">
              <span className={cn("flex size-12 shrink-0 items-center justify-center rounded-[8px] border", toneClasses[blueprint.accent])}>
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--hos-color-text-muted)]">
                  {blueprint.eyebrow}
                </p>
                <h1 className="mt-2 text-3xl font-semibold tracking-[0] text-[var(--hos-color-text)] sm:text-4xl">
                  {blueprint.title}
                </h1>
                <p className="mt-3 max-w-3xl text-base leading-7 text-[var(--hos-color-text-muted)]">
                  {blueprint.description}
                </p>
                <div className="mt-5 grid max-w-2xl gap-3 sm:grid-cols-3">
                  {[
                    { icon: Activity, label: "Live telemetry", value: "Sub-second" },
                    { icon: ShieldCheck, label: "Governance", value: "Attested" },
                    { icon: RadioTower, label: "AI mesh", value: "Online" }
                  ].map((item) => {
                    const ItemIcon = item.icon;

                    return (
                      <div className="rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] p-3 shadow-sm backdrop-blur-xl" key={item.label}>
                        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--hos-color-text-muted)]">
                          <ItemIcon aria-hidden="true" className="size-3.5 text-blue-600 dark:text-blue-300" />
                          {item.label}
                        </div>
                        <p className="mt-1 text-sm font-semibold text-[var(--hos-color-text)]">{item.value}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          <div className="relative rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] p-4 shadow-[0_22px_70px_rgba(37,99,235,0.12)] backdrop-blur-xl">
            <div className="flex items-center justify-between gap-3">
              <AiAvatar mode="thinking" size="md" />
              <StatusPill status="Online" tone="emerald" />
            </div>
            <div className="mt-5 rounded-[8px] border border-[var(--hos-color-border)] bg-slate-950 p-4 text-white shadow-inner">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">AI health score</p>
                  <p className="mt-2 text-4xl font-semibold">{blueprint.heroMetric}</p>
                </div>
                <motion.div
                  animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
                  className="relative flex size-16 items-center justify-center rounded-full border border-cyan-300/30"
                  transition={reduceMotion ? { duration: 0 } : { duration: 16, repeat: Infinity, ease: "linear" }}
                >
                  <span className="absolute inset-2 rounded-full border border-blue-400/30" />
                  <Sparkles aria-hidden="true" className="size-5 text-cyan-200" />
                </motion.div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                {["Policy", "Twin", "Agents"].map((item) => (
                  <span className="rounded-[6px] border border-white/10 bg-white/5 px-2 py-1 text-center text-slate-300" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <Toolbar blueprint={blueprint} />
      <KpiGrid metrics={blueprint.kpis} />

      <div className={cn("grid gap-6", blueprint.layout === "command" ? "xl:grid-cols-[minmax(0,1.35fr)_390px]" : "xl:grid-cols-[minmax(0,1fr)_360px]")}>
        <div className="space-y-6">
          {blueprint.id === "digital-twin" ? (
            <SurfaceCard className="overflow-hidden p-0">
              <SignatureDigitalTwinCanvas
                active
                className="relative min-h-[720px] overflow-hidden bg-slate-950 text-white"
                reducedMotion={Boolean(reduceMotion)}
                variant="page"
              />
            </SurfaceCard>
          ) : null}

          <SpecializedPanel blueprint={blueprint} />

          <div className={cn("grid gap-6", blueprint.layout === "finance" ? "lg:grid-cols-[0.9fr_1.1fr]" : "lg:grid-cols-2")}>
            <ChartPanel
              data={blueprint.chart}
              description="Actual performance against AI forecast across the active command window."
              title={`${blueprint.title} trend`}
              variant={blueprint.layout === "finance" || blueprint.layout === "governance" ? "bar" : "area"}
            />
            <SurfaceCard>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-[var(--hos-color-text)]">Operational details</h2>
                  <p className="mt-1 text-sm text-[var(--hos-color-text-muted)]">Live page-specific indicators.</p>
                </div>
                <StatusPill status="Tracked" tone={blueprint.accent} />
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {blueprint.detailCards.map((card) => (
                  <motion.article
                    className="hos-premium-surface rounded-[8px] border border-[var(--hos-color-border)] bg-slate-50/80 p-4 shadow-sm backdrop-blur-xl dark:bg-slate-900/60"
                    key={card.label}
                    whileHover={{ y: -3 }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-medium text-[var(--hos-color-text-muted)]">{card.label}</p>
                      <span className={cn("size-2.5 rounded-full", dotClass(card.tone))} />
                    </div>
                    <p className="mt-2 text-2xl font-semibold text-[var(--hos-color-text)]">{card.value}</p>
                    <p className="mt-1 text-xs text-[var(--hos-color-text-muted)]">{card.detail}</p>
                  </motion.article>
                ))}
              </div>
            </SurfaceCard>
          </div>

          <DataTable columns={tableColumns} rows={blueprint.table.rows} title={blueprint.table.title} />
          <WorkflowRail steps={blueprint.timeline.map((step) => `${step.label} - ${step.status}`)} />
          <StateGallery
            blueprint={blueprint}
            emptyPreview={emptyPreview}
            errorPreview={errorPreview}
            loadingPreview={loadingPreview}
            setEmptyPreview={setEmptyPreview}
            setErrorPreview={setErrorPreview}
            setLoadingPreview={setLoadingPreview}
          />
        </div>

        <RightRail blueprint={blueprint} />
      </div>

      <FloatingAction label={blueprint.quickActions[0] ?? "Create workflow"} tone={blueprint.accent} />
    </div>
  );
}

function Toolbar({ blueprint }: { readonly blueprint: PageBlueprint }) {
  return (
    <SurfaceCard className="hos-aurora-border p-4">
      <div className="grid gap-3 xl:grid-cols-[minmax(260px,1fr)_auto] xl:items-center">
        <label className="group relative block">
          <span className="sr-only">Search {blueprint.title}</span>
          <Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--hos-color-text-muted)]" />
          <input
            aria-label={`Search ${blueprint.title}`}
            className="h-12 w-full rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] pl-10 pr-3 text-sm shadow-sm outline-none backdrop-blur-xl transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 sm:pr-28"
            placeholder={blueprint.searchPlaceholder}
            type="search"
          />
          <span className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 items-center gap-1 rounded-[6px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface)] px-2 py-1 text-[11px] font-semibold text-[var(--hos-color-text-muted)] sm:inline-flex">
            <Sparkles aria-hidden="true" className="size-3" />
            AI search
          </span>
        </label>
        <div className="flex flex-wrap gap-2">
          {blueprint.filters.map((filter) => (
            <motion.button
              className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] px-3 text-sm font-semibold text-[var(--hos-color-text)] shadow-sm backdrop-blur-xl transition hover:border-blue-400/60 hover:bg-blue-500/10"
              key={filter}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Filter aria-hidden="true" className="size-4" />
              {filter}
            </motion.button>
          ))}
          <Button variant="outline">
            <SlidersHorizontal aria-hidden="true" className="size-4" />
            Filters
          </Button>
          <Button variant="outline">
            <Download aria-hidden="true" className="size-4" />
            Export
          </Button>
          <Button variant="outline">
            <RefreshCw aria-hidden="true" className="size-4" />
            Refresh
          </Button>
          <Button>
            <Plus aria-hidden="true" className="size-4" />
            Create
          </Button>
        </div>
      </div>
    </SurfaceCard>
  );
}

function RightRail({ blueprint }: { readonly blueprint: PageBlueprint }) {
  return (
    <aside className="space-y-6 xl:sticky xl:top-24 xl:self-start">
      <AiRecommendationPanel recommendations={blueprint.ai} />
      <SurfaceCard className="hos-aurora-border">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-[var(--hos-color-text)]">Quick actions</h2>
            <p className="mt-1 text-sm text-[var(--hos-color-text-muted)]">High-confidence operational shortcuts.</p>
          </div>
          <Zap aria-hidden="true" className="size-5 text-blue-600 dark:text-blue-300" />
        </div>
        <div className="mt-5 grid gap-2">
          {blueprint.quickActions.map((action, index) => (
            <motion.div key={action} whileHover={{ x: 3 }} transition={{ duration: 0.16 }}>
              <Button className="w-full justify-between" variant="outline">
                <span className="flex items-center gap-2">
                  <span className="flex size-5 items-center justify-center rounded-full bg-blue-500/10 text-[10px] font-semibold text-blue-700 dark:text-blue-200">
                    {index + 1}
                  </span>
                  {action}
                </span>
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Button>
            </motion.div>
          ))}
        </div>
      </SurfaceCard>
      <ActivityFeed items={blueprint.activity} title="Recent activity" />
      <SurfaceCard>
        <h2 className="text-base font-semibold text-[var(--hos-color-text)]">Timeline</h2>
        <div className="mt-5 space-y-4">
          {blueprint.timeline.map((step, index) => (
            <motion.div className="flex gap-3" key={step.label} whileHover={{ x: 2 }}>
              <span className={cn("mt-1 flex size-7 items-center justify-center rounded-full text-xs font-semibold text-white", dotBg(step.tone))}>
                {index + 1}
              </span>
              <div className="min-w-0">
                <p className="font-semibold text-[var(--hos-color-text)]">{step.label}</p>
                <p className="mt-1 text-sm text-[var(--hos-color-text-muted)]">
                  {step.time} - {step.status}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </SurfaceCard>
      <CalendarCard />
      <FileUploadCard />
    </aside>
  );
}

function SpecializedPanel({ blueprint }: { readonly blueprint: PageBlueprint }) {
  if (blueprint.id === "copilot") {
    return (
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <ChatInterface />
        <VoiceAssistant />
      </div>
    );
  }

  if (blueprint.id === "ambulances") {
    return <MapPlaceholder />;
  }

  if (blueprint.id === "ai-agents") {
    return <AgentGrid />;
  }

  if (blueprint.id === "audit-log") {
    return <AuditStream items={blueprint.activity} />;
  }

  const featureCopy = featurePanelCopy(blueprint.id);

  return (
    <SurfaceCard className="hos-aurora-border">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-base font-semibold text-[var(--hos-color-text)]">{featureCopy.title}</h2>
          <p className="mt-1 max-w-3xl text-sm leading-6 text-[var(--hos-color-text-muted)]">{featureCopy.description}</p>
        </div>
        <StatusPill status={featureCopy.status} tone={blueprint.accent} />
      </div>
      <div className={cn("mt-5 grid gap-3", blueprint.layout === "clinical" ? "md:grid-cols-3" : "md:grid-cols-4")}>
        {featureCopy.items.map((item, index) => (
          <motion.article
            className="hos-premium-surface min-h-[132px] rounded-[8px] border border-[var(--hos-color-border)] bg-slate-50/80 p-4 shadow-sm backdrop-blur-xl dark:bg-slate-900/60"
            key={item}
            transition={{ delay: index * 0.04 }}
            whileHover={{ rotateX: 1.4, y: -4 }}
          >
            <div className="flex items-center justify-between gap-3">
              <span className={cn("size-2.5 rounded-full", dotClass(tonesForIndex(index)))}/>
              <Clock3 aria-hidden="true" className="size-4 text-[var(--hos-color-text-muted)]" />
            </div>
            <h3 className="mt-5 font-semibold text-[var(--hos-color-text)]">{item}</h3>
            <p className="mt-2 text-sm leading-6 text-[var(--hos-color-text-muted)]">
              Live queue, owner, SLA, and AI confidence are tracked.
            </p>
          </motion.article>
        ))}
      </div>
    </SurfaceCard>
  );
}

function StateGallery({
  blueprint,
  emptyPreview,
  errorPreview,
  loadingPreview,
  setEmptyPreview,
  setErrorPreview,
  setLoadingPreview
}: {
  readonly blueprint: PageBlueprint;
  readonly emptyPreview: boolean;
  readonly errorPreview: boolean;
  readonly loadingPreview: boolean;
  readonly setEmptyPreview: (value: boolean) => void;
  readonly setErrorPreview: (value: boolean) => void;
  readonly setLoadingPreview: (value: boolean) => void;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <SurfaceCard>
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-[var(--hos-color-text)]">Loading state</h2>
          <Button className="h-8 px-2" onClick={() => setLoadingPreview(!loadingPreview)} variant="outline">
            Preview
          </Button>
        </div>
        <div className="mt-5 space-y-3">
          {loadingPreview ? (
            <>
              <div className="hos-shimmer h-4 w-2/3 rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="hos-shimmer h-20 rounded-[8px] bg-slate-200 dark:bg-slate-800" />
              <div className="flex items-center gap-2 text-sm text-[var(--hos-color-text-muted)]">
                <Loader2 aria-hidden="true" className="size-4 animate-spin" />
                Syncing {blueprint.title.toLowerCase()} telemetry
              </div>
            </>
          ) : (
            <p className="text-sm leading-6 text-[var(--hos-color-text-muted)]">Skeletons are available for slow network, charts, tables, and AI panels.</p>
          )}
        </div>
      </SurfaceCard>
      <div>
        {emptyPreview ? (
          <EmptyState {...blueprint.emptyState} />
        ) : (
          <SurfaceCard>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[var(--hos-color-text)]">Empty state</h2>
              <Button className="h-8 px-2" onClick={() => setEmptyPreview(true)} variant="outline">
                Preview
              </Button>
            </div>
            <p className="mt-4 text-sm leading-6 text-[var(--hos-color-text-muted)]">{blueprint.emptyState.description}</p>
          </SurfaceCard>
        )}
      </div>
      <div>
        {errorPreview ? (
          <ErrorState />
        ) : (
          <SurfaceCard>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[var(--hos-color-text)]">Error state</h2>
              <Button className="h-8 px-2" onClick={() => setErrorPreview(true)} variant="outline">
                Preview
              </Button>
            </div>
            <p className="mt-4 text-sm leading-6 text-[var(--hos-color-text-muted)]">{blueprint.errorState.description}</p>
          </SurfaceCard>
        )}
      </div>
    </div>
  );
}

function FloatingAction({ label, tone }: { readonly label: string; readonly tone: PageBlueprint["accent"] }) {
  return (
    <motion.button
      className={cn(
        "fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold shadow-[0_22px_70px_rgba(15,23,42,0.18)] backdrop-blur-xl",
        toneClasses[tone]
      )}
      type="button"
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      <Sparkles aria-hidden="true" className="size-4" />
      {label}
    </motion.button>
  );
}

function featurePanelCopy(id: PageBlueprint["id"]): { title: string; description: string; status: string; items: readonly string[] } {
  const common = {
    status: "Live",
    title: "Operational workspace",
    description: "Focused work surface with queues, owners, risk, SLA, and AI-assisted prioritization."
  };

  const map: Partial<Record<PageBlueprint["id"], { title: string; description: string; status: string; items: readonly string[] }>> = {
    patients: {
      ...common,
      title: "Patient command file",
      description: "Directory, timeline, medical history, vitals, prescriptions, lab reports, appointments, and AI summary.",
      items: ["Patient Directory", "Patient Timeline", "Medical History", "Vitals", "Prescriptions", "Lab Reports"]
    },
    doctors: { ...common, items: ["Schedules", "Appointments", "Today's Patients", "Performance", "AI Assistant", "Consultation Stats"] },
    nurses: { ...common, items: ["Shift Board", "Assigned Patients", "Medication Queue", "Vitals", "Tasks", "Shift Handover"] },
    emergency: { ...common, title: "Emergency control surface", items: ["Live Queue", "Triage Board", "Critical Alerts", "Ambulance ETA", "Trauma Bays", "Emergency Analytics"] },
    icu: { ...common, items: ["Live Beds", "Critical Patients", "Ventilators", "Risk Predictions", "Vitals Dashboard", "Step-down Plan"] },
    beds: { ...common, title: "Interactive bed grid", items: ["Available", "Occupied", "Cleaning", "Reserved", "Transfers", "AI Recommendations"] },
    pharmacy: { ...common, items: ["Medicine Stock", "Expiry", "Inventory", "Orders", "Suppliers", "Drug Safety"] },
    laboratory: { ...common, items: ["Sample Tracking", "Pending Tests", "Completed Tests", "Critical Results", "Quality Check", "Analyzer Queue"] },
    radiology: { ...common, items: ["Imaging Queue", "CT", "MRI", "Ultrasound", "Reports", "Contrast Safety"] },
    "operation-theatre": { ...common, items: ["OT Schedule", "Doctors", "Equipment", "Operations Timeline", "PACU", "Turnover"] },
    inventory: { ...common, items: ["Medical Equipment", "Consumables", "Maintenance", "Suppliers", "Purchase Orders", "Expiry Alerts"] },
    billing: { ...common, items: ["Invoices", "Payments", "Revenue", "Transactions", "Denials", "Receipts"] },
    insurance: { ...common, items: ["Claims", "Approvals", "Coverage", "Pre-Auth", "Settlement", "Appeals"] },
    analytics: { ...common, items: ["Executive KPIs", "Revenue", "Patient Flow", "Department Performance", "Forecasts", "Benchmarks"] },
    reports: { ...common, items: ["AI Reports", "Export", "PDF Preview", "Schedules", "Approvals", "Report Viewer"] },
    notifications: { ...common, items: ["Real-time Alerts", "Emergency Alerts", "AI Alerts", "Acknowledgement", "Routing Rules", "Escalations"] },
    admin: { ...common, items: ["Users", "Roles", "Permissions", "System Health", "Tenants", "Policy"] },
    profile: { ...common, items: ["Medical Profile", "Activity", "Sessions", "Security", "Preferences", "Devices"] },
    settings: { ...common, items: ["Hospital Config", "Theme", "Notifications", "Security", "Integrations", "Feature Flags"] },
    "ai-insights": { ...common, items: ["Predictions", "Explainability", "Drift", "Approvals", "Impact", "Model Cards"] },
    help: { ...common, items: ["Support Tickets", "Clinical Guides", "Admin Help", "AI Safety", "Training", "Escalation"] },
    documentation: { ...common, items: ["API Docs", "Runbooks", "Workflow Docs", "Twin Engine", "Integrations", "Changelog"] }
  };

  return map[id] ?? { ...common, items: ["Queue", "Owners", "SLA", "Risk", "Actions", "Audit"] };
}

function dotClass(tone: PageBlueprint["accent"]) {
  return {
    "bg-amber-500": tone === "amber",
    "bg-blue-600": tone === "blue",
    "bg-cyan-600": tone === "cyan",
    "bg-emerald-600": tone === "emerald",
    "bg-rose-600": tone === "rose",
    "bg-slate-500": tone === "slate",
    "bg-violet-600": tone === "violet"
  };
}

function dotBg(tone: PageBlueprint["accent"]) {
  return {
    "bg-amber-500": tone === "amber",
    "bg-blue-600": tone === "blue",
    "bg-cyan-600": tone === "cyan",
    "bg-emerald-600": tone === "emerald",
    "bg-rose-600": tone === "rose",
    "bg-slate-500": tone === "slate",
    "bg-violet-600": tone === "violet"
  };
}

function tonesForIndex(index: number): PageBlueprint["accent"] {
  return (["blue", "cyan", "emerald", "amber", "rose", "violet"] as const)[index % 6]!;
}
