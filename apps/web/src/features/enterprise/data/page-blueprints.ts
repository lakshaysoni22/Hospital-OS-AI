"use client";

import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Ambulance,
  BadgeDollarSign,
  BedDouble,
  Bell,
  BookOpen,
  Bot,
  BrainCircuit,
  Building2,
  CalendarClock,
  ClipboardCheck,
  Command,
  FileBarChart,
  FileText,
  FlaskConical,
  HeartPulse,
  HelpCircle,
  Microscope,
  Pill,
  Radiation,
  ReceiptText,
  Settings,
  ShieldCheck,
  Stethoscope,
  UserCog,
  UserRound,
  Users,
  Warehouse
} from "lucide-react";

import type { ActivityItem, AiRecommendation, ChartDatum, KpiMetric, StatusTone, TableRecord } from "./mock-data";

export type PageBlueprintKey =
  | "dashboard"
  | "command-center"
  | "digital-twin"
  | "copilot"
  | "patients"
  | "doctors"
  | "nurses"
  | "emergency"
  | "icu"
  | "beds"
  | "pharmacy"
  | "laboratory"
  | "radiology"
  | "operation-theatre"
  | "ambulances"
  | "inventory"
  | "billing"
  | "insurance"
  | "analytics"
  | "reports"
  | "notifications"
  | "admin"
  | "profile"
  | "settings"
  | "audit-log"
  | "ai-insights"
  | "ai-agents"
  | "help"
  | "documentation";

export interface PageBlueprint {
  readonly accent: StatusTone;
  readonly ai: readonly AiRecommendation[];
  readonly activity: readonly ActivityItem[];
  readonly chart: readonly ChartDatum[];
  readonly description: string;
  readonly detailCards: readonly DetailCard[];
  readonly emptyState: StateBlock;
  readonly errorState: StateBlock;
  readonly eyebrow: string;
  readonly filters: readonly string[];
  readonly heroMetric: string;
  readonly icon: LucideIcon;
  readonly id: PageBlueprintKey;
  readonly kpis: readonly KpiMetric[];
  readonly layout: "command" | "clinical" | "ops" | "finance" | "governance" | "support";
  readonly quickActions: readonly string[];
  readonly searchPlaceholder: string;
  readonly table: {
    readonly rows: readonly TableRecord[];
    readonly title: string;
  };
  readonly timeline: readonly TimelineStep[];
  readonly title: string;
}

export interface DetailCard {
  readonly label: string;
  readonly value: string;
  readonly detail: string;
  readonly tone: StatusTone;
}

export interface TimelineStep {
  readonly label: string;
  readonly time: string;
  readonly status: string;
  readonly tone: StatusTone;
}

export interface StateBlock {
  readonly title: string;
  readonly description: string;
  readonly action: string;
}

const tones: readonly StatusTone[] = ["blue", "cyan", "emerald", "amber", "rose", "violet", "slate"];

function trend(seed: number): readonly number[] {
  return [seed, seed + 4, seed + 2, seed + 9, seed + 12, seed + 10, seed + 16];
}

function chart(seed: number, labels: readonly string[] = ["06:00", "09:00", "12:00", "15:00", "18:00", "21:00"]): readonly ChartDatum[] {
  return labels.map((label, index) => ({
    label,
    predicted: seed + index * 4 + 8,
    value: seed + index * 3 + (index % 2 === 0 ? 5 : 9)
  }));
}

function kpis(seed: number, labels: readonly [string, string, string, string], accent: StatusTone): readonly KpiMetric[] {
  return [
    { label: labels[0], value: `${seed + 37}%`, delta: "+6.4% optimized", tone: accent, trend: trend(seed) },
    { label: labels[1], value: `${seed + 14}`, delta: "AI reviewed", tone: "emerald", trend: trend(seed - 5) },
    { label: labels[2], value: `${Math.max(3, 42 - seed)}m`, delta: "-12m cycle", tone: "cyan", trend: trend(seed - 12) },
    { label: labels[3], value: `${seed + 55}%`, delta: "SLA protected", tone: "violet", trend: trend(seed + 3) }
  ];
}

function rows(title: string, owners: readonly string[]): readonly TableRecord[] {
  return owners.map((owner, index) => ({
    id: `${title.toLowerCase().replaceAll(" ", "-")}-${index + 1}`,
    meta: index % 2 === 0 ? "AI matched" : "Policy reviewed",
    name: `${title} ${["case", "queue", "round", "review", "request"][index % 5]} ${index + 1}`,
    owner,
    priority: index === 0 ? "Critical" : index === 1 ? "High" : index === 2 ? "Medium" : "Routine",
    status: index === 0 ? "Escalated" : index === 1 ? "In progress" : "Stable",
    updated: index === 0 ? "2m ago" : index === 1 ? "9m ago" : index === 2 ? "18m ago" : "41m ago"
  }));
}

function ai(title: string, focus: string): readonly AiRecommendation[] {
  return [
    {
      title: `${title} pressure signal`,
      recommendation: `AI recommends prioritizing ${focus} for the next operating window based on live load and SLA risk.`,
      impact: "High operational impact",
      confidence: "94%"
    },
    {
      title: "Capacity protection",
      recommendation: "Route low-risk work to the least constrained team and keep human approval for safety-sensitive actions.",
      impact: "Reduces queue variance",
      confidence: "89%"
    },
    {
      title: "Governance check",
      recommendation: "All recommendations are logged with trace IDs, confidence, and reviewer attribution.",
      impact: "Audit ready",
      confidence: "99%"
    }
  ];
}

function activities(subject: string, accent: StatusTone): readonly ActivityItem[] {
  return [
    { actor: `${subject} AI Agent`, detail: "Generated a prioritized action set with policy-safe recommendations.", time: "2m", tone: accent },
    { actor: "Command Center", detail: "Updated live capacity, risk, and staffing signals across the hospital twin.", time: "8m", tone: "blue" },
    { actor: "Clinical Operations", detail: "Reviewed exceptions and moved two items into human approval.", time: "16m", tone: "amber" },
    { actor: "Audit Service", detail: "Captured access, export, and AI decision events in immutable log stream.", time: "24m", tone: "emerald" }
  ];
}

function details(labels: readonly [string, string, string, string], seed: number): readonly DetailCard[] {
  return labels.map((label, index) => ({
    label,
    value: index === 0 ? `${seed + 21}%` : index === 1 ? `${seed + 8}` : index === 2 ? `${Math.max(2, 31 - seed)}m` : `${seed + 48}%`,
    detail: ["Live signal", "Active work", "Median cycle", "Policy score"][index]!,
    tone: tones[index]!
  }));
}

function timeline(subject: string): readonly TimelineStep[] {
  return [
    { label: `${subject} intake`, time: "Now", status: "Live", tone: "blue" },
    { label: "AI classification", time: "+3m", status: "Governed", tone: "violet" },
    { label: "Human review", time: "+9m", status: "Queued", tone: "amber" },
    { label: "Operational action", time: "+18m", status: "Ready", tone: "emerald" }
  ];
}

function blueprint(input: {
  readonly accent: StatusTone;
  readonly description: string;
  readonly detailLabels: readonly [string, string, string, string];
  readonly eyebrow: string;
  readonly filters: readonly string[];
  readonly focus: string;
  readonly icon: LucideIcon;
  readonly id: PageBlueprintKey;
  readonly kpiLabels: readonly [string, string, string, string];
  readonly layout: PageBlueprint["layout"];
  readonly owners: readonly string[];
  readonly quickActions: readonly string[];
  readonly seed: number;
  readonly title: string;
}): PageBlueprint {
  return {
    accent: input.accent,
    activity: activities(input.title, input.accent),
    ai: ai(input.title, input.focus),
    chart: chart(input.seed),
    description: input.description,
    detailCards: details(input.detailLabels, input.seed),
    emptyState: {
      title: `No ${input.title.toLowerCase()} records in this view`,
      description: "Filters are active and the operational model is still monitoring upstream signals.",
      action: "Reset filters"
    },
    errorState: {
      title: `${input.title} feed degraded`,
      description: "Fallback cache is active while live telemetry reconnects. No critical action is blocked.",
      action: "Retry sync"
    },
    eyebrow: input.eyebrow,
    filters: input.filters,
    heroMetric: `${input.seed + 62}%`,
    icon: input.icon,
    id: input.id,
    kpis: kpis(input.seed, input.kpiLabels, input.accent),
    layout: input.layout,
    quickActions: input.quickActions,
    searchPlaceholder: `Search ${input.title.toLowerCase()}, owners, patients, rooms, or AI signals...`,
    table: {
      rows: rows(input.title, input.owners),
      title: `${input.title} operating worklist`
    },
    timeline: timeline(input.title),
    title: input.title
  };
}

export const pageBlueprints = {
  dashboard: blueprint({
    accent: "blue",
    description: "Executive command surface for network health, patient flow, revenue integrity, and AI risk reduction.",
    detailLabels: ["Hospital health", "Open decisions", "Command lag", "Board readiness"],
    eyebrow: "Executive Dashboard",
    filters: ["Network", "Today", "High risk", "Board view"],
    focus: "network capacity and revenue protection",
    icon: FileBarChart,
    id: "dashboard",
    kpiLabels: ["Network occupancy", "AI risk avoided", "Emergency wait", "Revenue integrity"],
    layout: "command",
    owners: ["Executive Office", "COO Desk", "Clinical Quality", "Revenue Integrity"],
    quickActions: ["Generate board brief", "Open command huddle", "Export KPI pack"],
    seed: 48,
    title: "Executive Dashboard"
  }),
  "command-center": blueprint({
    accent: "rose",
    description: "Live hospital command center for surge decisions, bottleneck mitigation, and cross-department execution.",
    detailLabels: ["Live incidents", "Capacity risk", "Escalations", "Sync health"],
    eyebrow: "Command Center",
    filters: ["Critical", "Next 2 hours", "AI recommended", "Unassigned"],
    focus: "surge response and department coordination",
    icon: Command,
    id: "command-center",
    kpiLabels: ["Surge index", "Open incidents", "Response lag", "Agent sync"],
    layout: "command",
    owners: ["Command Lead", "ER Pod Red", "ICU Desk", "Security"],
    quickActions: ["Start incident bridge", "Assign commander", "Broadcast update"],
    seed: 55,
    title: "Command Center"
  }),
  "digital-twin": blueprint({
    accent: "cyan",
    description: "Interactive AI digital twin showing live floors, rooms, beds, ambulances, heatmaps, and recommendations.",
    detailLabels: ["Twin sync", "Live nodes", "Heat alerts", "AI pulse"],
    eyebrow: "Interactive Digital Twin",
    filters: ["Heatmap", "ICU", "Emergency", "Ambulances"],
    focus: "campus occupancy, telemetry, and spatial risk",
    icon: Building2,
    id: "digital-twin",
    kpiLabels: ["Live occupancy", "Available beds", "Heat alerts", "AI actions"],
    layout: "command",
    owners: ["Twin Engine", "Facilities", "Bed Desk", "AI Safety"],
    quickActions: ["Run surge simulation", "Publish plan", "Open replay"],
    seed: 49,
    title: "AI Digital Hospital Twin"
  }),
  copilot: blueprint({
    accent: "violet",
    description: "Hospital-wide AI copilot for summaries, natural language queries, reports, and operational planning.",
    detailLabels: ["Grounding", "Active chats", "Avg latency", "Guardrail pass"],
    eyebrow: "AI Copilot",
    filters: ["Clinical", "Operations", "Reports", "Approved"],
    focus: "safe AI assistance and natural language operations",
    icon: BrainCircuit,
    id: "copilot",
    kpiLabels: ["Grounded answers", "Open tasks", "Response time", "Safety score"],
    layout: "support",
    owners: ["Chief Agent", "Emergency Agent", "ICU Agent", "Revenue Agent"],
    quickActions: ["Ask hospital status", "Generate summary", "Start voice mode"],
    seed: 52,
    title: "AI Copilot"
  }),
  patients: blueprint({
    accent: "blue",
    description: "Patient directory, medical history, vitals, prescriptions, lab reports, appointments, and AI risk summaries.",
    detailLabels: ["Risk score", "Vitals due", "Open orders", "Care sync"],
    eyebrow: "Patient Module",
    filters: ["High acuity", "Admitted", "Discharge ready", "Needs review"],
    focus: "patient risk, timelines, and care plan coordination",
    icon: Users,
    id: "patients",
    kpiLabels: ["Care plan sync", "Open tasks", "Avg wait", "Consent coverage"],
    layout: "clinical",
    owners: ["Care Navigation", "Ward 5A", "Discharge Desk", "Quality Team"],
    quickActions: ["Register patient", "Create appointment", "Draft AI summary"],
    seed: 42,
    title: "Patients"
  }),
  doctors: blueprint({
    accent: "emerald",
    description: "Doctor schedules, appointments, today's patients, consultation statistics, performance, and AI assistance.",
    detailLabels: ["Coverage", "Consults", "Handoff lag", "Performance"],
    eyebrow: "Doctor Module",
    filters: ["On duty", "Consults", "Delayed", "Specialty"],
    focus: "doctor schedules, consultations, and clinical workload",
    icon: Stethoscope,
    id: "doctors",
    kpiLabels: ["Consult coverage", "Open consults", "Handoff lag", "Credential compliance"],
    layout: "clinical",
    owners: ["Dr. Rao", "Dr. Chen", "Medical Affairs", "Nocturnist Pod"],
    quickActions: ["Assign consult", "Open schedule", "Start handoff"],
    seed: 50,
    title: "Doctors"
  }),
  nurses: blueprint({
    accent: "cyan",
    description: "Shift board, assigned patients, medication queue, vitals, care tasks, and workload balancing.",
    detailLabels: ["Shift fit", "Med queue", "Vitals due", "Task load"],
    eyebrow: "Nurse Module",
    filters: ["Current shift", "Medication due", "Vitals overdue", "High workload"],
    focus: "nursing assignments, medication queues, and care tasks",
    icon: HeartPulse,
    id: "nurses",
    kpiLabels: ["Assignment fit", "Open rounds", "Response lag", "Skill coverage"],
    layout: "clinical",
    owners: ["Charge Nurse ICU", "Ward 3B", "Float Pool", "Nursing Office"],
    quickActions: ["Balance shift", "Assign task", "Start handover"],
    seed: 46,
    title: "Nurses"
  }),
  emergency: blueprint({
    accent: "rose",
    description: "Live emergency queue, triage board, critical alerts, ambulance ETA, and emergency analytics.",
    detailLabels: ["Triage load", "Red cases", "Ambulance ETA", "Trauma bays"],
    eyebrow: "Emergency Dashboard",
    filters: ["Red triage", "Incoming EMS", "No bed", "SLA risk"],
    focus: "triage throughput, critical alerts, and ambulance arrivals",
    icon: Activity,
    id: "emergency",
    kpiLabels: ["Triage load", "Incoming cases", "Door-to-doc", "SLA protection"],
    layout: "clinical",
    owners: ["ER Pod Red", "Triage Lead", "Trauma Bay", "Security Desk"],
    quickActions: ["Open trauma bay", "Dispatch alert", "Reserve ICU bed"],
    seed: 58,
    title: "Emergency"
  }),
  icu: blueprint({
    accent: "amber",
    description: "Live ICU beds, critical patients, ventilators, vitals dashboard, and risk predictions.",
    detailLabels: ["Critical beds", "Ventilators", "Risk index", "Step-down"],
    eyebrow: "ICU Dashboard",
    filters: ["Ventilator", "High risk", "Step-down", "Isolation"],
    focus: "ICU capacity, ventilator readiness, and patient risk",
    icon: ClipboardCheck,
    id: "icu",
    kpiLabels: ["Critical occupancy", "Vent alerts", "Review lag", "Step-down confidence"],
    layout: "clinical",
    owners: ["ICU Pod 1", "Respiratory Team", "Intensivist Desk", "Rapid Response"],
    quickActions: ["Reserve vent", "Start rounds", "Prepare transfer"],
    seed: 54,
    title: "ICU"
  }),
  beds: blueprint({
    accent: "blue",
    description: "Interactive bed grid with availability, cleaning, transfers, and AI bed recommendations.",
    detailLabels: ["Available", "Cleaning", "Transfers", "Predicted demand"],
    eyebrow: "Bed Management",
    filters: ["Available", "Cleaning", "Reserved", "Transfer ready"],
    focus: "bed availability, cleaning queues, and transfer orchestration",
    icon: BedDouble,
    id: "beds",
    kpiLabels: ["Occupancy", "Transfer queue", "Cleaning lag", "Throughput"],
    layout: "ops",
    owners: ["Bed Desk", "EVS Team", "Ward 4C", "Discharge Lounge"],
    quickActions: ["Assign bed", "Mark clean", "Create transfer"],
    seed: 48,
    title: "Bed Management"
  }),
  pharmacy: blueprint({
    accent: "violet",
    description: "Medicine stock, expiry, inventory, orders, suppliers, and safety validation queues.",
    detailLabels: ["Stock health", "Expiry risk", "Orders", "Supplier SLA"],
    eyebrow: "Pharmacy",
    filters: ["Expiry", "Low stock", "High risk", "Cold chain"],
    focus: "medicine stock, orders, suppliers, and expiry prevention",
    icon: Pill,
    id: "pharmacy",
    kpiLabels: ["Verification SLA", "Risk orders", "Fill time", "Stock confidence"],
    layout: "ops",
    owners: ["Main Pharmacy", "Clinical Rx", "Cold Chain", "Oncology Rx"],
    quickActions: ["Create order", "Validate stock", "Notify supplier"],
    seed: 44,
    title: "Pharmacy"
  }),
  laboratory: blueprint({
    accent: "emerald",
    description: "Sample tracking, pending tests, completed tests, critical results, and analyzer performance.",
    detailLabels: ["Samples", "Pending tests", "Critical results", "Analyzer uptime"],
    eyebrow: "Laboratory",
    filters: ["Critical", "Pending", "Completed", "Quality check"],
    focus: "sample tracking, pending tests, and critical result escalation",
    icon: FlaskConical,
    id: "laboratory",
    kpiLabels: ["Specimen flow", "Critical values", "TAT", "Analyzer uptime"],
    layout: "ops",
    owners: ["Core Lab", "Microbiology", "Phlebotomy", "Pathology"],
    quickActions: ["Receive sample", "Publish result", "Escalate critical"],
    seed: 40,
    title: "Laboratory"
  }),
  radiology: blueprint({
    accent: "cyan",
    description: "Imaging queue for CT, MRI, ultrasound, reports, contrast safety, and modality utilization.",
    detailLabels: ["CT queue", "MRI queue", "Ultrasound", "Report SLA"],
    eyebrow: "Radiology",
    filters: ["CT", "MRI", "Ultrasound", "STAT reads"],
    focus: "imaging queues, modality load, and report turnaround",
    icon: Radiation,
    id: "radiology",
    kpiLabels: ["Modality use", "STAT reads", "Scan wait", "Report SLA"],
    layout: "ops",
    owners: ["CT Suite", "MRI Desk", "Radiologist Pool", "Transport"],
    quickActions: ["Book scan", "Assign reader", "Publish report"],
    seed: 43,
    title: "Radiology"
  }),
  "operation-theatre": blueprint({
    accent: "amber",
    description: "OT schedule, doctors, equipment, room turnover, and operations timeline.",
    detailLabels: ["Rooms live", "Cases today", "Equipment", "On-time starts"],
    eyebrow: "Operation Theatre",
    filters: ["Today", "Delayed", "Equipment ready", "PACU"],
    focus: "OT schedules, surgical teams, equipment, and turnover",
    icon: CalendarClock,
    id: "operation-theatre",
    kpiLabels: ["Room use", "Cases today", "Turnover", "On-time starts"],
    layout: "ops",
    owners: ["OR 1", "Anesthesia", "Sterile Core", "Surgery Scheduling"],
    quickActions: ["Schedule case", "Check equipment", "Notify PACU"],
    seed: 45,
    title: "Operation Theatre"
  }),
  ambulances: blueprint({
    accent: "rose",
    description: "Live ambulance tracking with GPS, drivers, emergency calls, route risk, and ETA intelligence.",
    detailLabels: ["Fleet ready", "Inbound", "ETA variance", "Driver status"],
    eyebrow: "Ambulance Tracking",
    filters: ["Inbound", "Available", "Delayed", "Critical"],
    focus: "ambulance GPS, drivers, routes, and emergency calls",
    icon: Ambulance,
    id: "ambulances",
    kpiLabels: ["Fleet readiness", "Incoming runs", "ETA variance", "Bay readiness"],
    layout: "ops",
    owners: ["A-07", "A-12", "EMS Dispatch", "ER Bay Lead"],
    quickActions: ["Dispatch unit", "Open map", "Alert ER bay"],
    seed: 47,
    title: "Ambulances"
  }),
  inventory: blueprint({
    accent: "emerald",
    description: "Medical equipment, consumables, maintenance, suppliers, and predictive stock control.",
    detailLabels: ["Equipment", "Consumables", "Maintenance", "Stock risk"],
    eyebrow: "Inventory",
    filters: ["Low stock", "Maintenance", "Expiry", "Supplier risk"],
    focus: "equipment, consumables, maintenance, and predictive inventory",
    icon: Warehouse,
    id: "inventory",
    kpiLabels: ["Stock confidence", "At-risk SKUs", "Reorder lag", "PAR accuracy"],
    layout: "ops",
    owners: ["Central Store", "Cath Lab", "Procurement", "Biomedical"],
    quickActions: ["Create PO", "Schedule service", "Reconcile stock"],
    seed: 39,
    title: "Inventory"
  }),
  billing: blueprint({
    accent: "violet",
    description: "Invoices, payments, revenue, transactions, charge capture, and denial prevention.",
    detailLabels: ["Invoices", "Payments", "Revenue", "Transactions"],
    eyebrow: "Billing",
    filters: ["Open invoices", "Paid", "Denied", "High value"],
    focus: "invoices, payments, revenue, and transaction integrity",
    icon: BadgeDollarSign,
    id: "billing",
    kpiLabels: ["Clean claims", "Open edits", "Cycle time", "Capture rate"],
    layout: "finance",
    owners: ["Revenue Desk", "Coding Team", "Cash Office", "Denials Pod"],
    quickActions: ["Create invoice", "Post payment", "Export ledger"],
    seed: 49,
    title: "Billing"
  }),
  insurance: blueprint({
    accent: "blue",
    description: "Claims, approvals, coverage, prior authorization, payer workflows, and settlement tracking.",
    detailLabels: ["Claims", "Approvals", "Coverage", "Settlement"],
    eyebrow: "Insurance",
    filters: ["Pending auth", "Approved", "Denied", "Appeals"],
    focus: "claims, approvals, coverage, and payer response",
    icon: ReceiptText,
    id: "insurance",
    kpiLabels: ["Auth coverage", "Payer tasks", "Approval lag", "Claim quality"],
    layout: "finance",
    owners: ["Prior Auth", "Payer Desk", "Case Management", "Claims Team"],
    quickActions: ["Verify policy", "Submit claim", "Draft appeal"],
    seed: 41,
    title: "Insurance"
  }),
  analytics: blueprint({
    accent: "cyan",
    description: "Executive KPIs, revenue trends, patient flow, department performance, and AI forecast quality.",
    detailLabels: ["KPI score", "Revenue", "Patient flow", "Dept rank"],
    eyebrow: "Analytics",
    filters: ["Executive", "Revenue", "Flow", "Departments"],
    focus: "executive KPIs, revenue, patient flow, and department performance",
    icon: FileBarChart,
    id: "analytics",
    kpiLabels: ["KPI accuracy", "Revenue lift", "Flow gain", "Forecast score"],
    layout: "finance",
    owners: ["Analytics Office", "Finance", "Operations", "Quality"],
    quickActions: ["Build dashboard", "Export model", "Compare departments"],
    seed: 51,
    title: "Analytics"
  }),
  reports: blueprint({
    accent: "violet",
    description: "AI generated reports, PDF previews, scheduled exports, executive briefs, and report governance.",
    detailLabels: ["AI reports", "PDF exports", "Schedules", "Approvals"],
    eyebrow: "Reports",
    filters: ["AI generated", "PDF", "Scheduled", "Needs approval"],
    focus: "AI generated reports, exports, PDFs, and executive packs",
    icon: FileText,
    id: "reports",
    kpiLabels: ["Reports ready", "Exports", "Review lag", "Accuracy"],
    layout: "finance",
    owners: ["Executive Reports", "Clinical Quality", "Finance", "Compliance"],
    quickActions: ["Generate report", "Preview PDF", "Schedule export"],
    seed: 38,
    title: "Reports"
  }),
  notifications: blueprint({
    accent: "amber",
    description: "Real-time alerts, emergency alerts, AI alerts, acknowledgement routing, and escalation tracking.",
    detailLabels: ["Real-time", "Emergency", "AI alerts", "Ack rate"],
    eyebrow: "Notifications",
    filters: ["Emergency", "AI", "Unread", "Escalated"],
    focus: "real-time alerts, AI alerts, and acknowledgement workflows",
    icon: Bell,
    id: "notifications",
    kpiLabels: ["Acknowledged", "Open alerts", "Median response", "Routing accuracy"],
    layout: "governance",
    owners: ["Command Desk", "ICU Lead", "Revenue Ops", "Safety Office"],
    quickActions: ["Send alert", "Create rule", "Mute low risk"],
    seed: 37,
    title: "Notifications"
  }),
  admin: blueprint({
    accent: "slate",
    description: "Users, roles, permissions, system health, tenant controls, and enterprise governance.",
    detailLabels: ["Users", "Roles", "Permissions", "System health"],
    eyebrow: "Admin Panel",
    filters: ["Admins", "Locked", "Pending", "Policy drift"],
    focus: "users, roles, permissions, and system health",
    icon: UserCog,
    id: "admin",
    kpiLabels: ["Policy health", "Open requests", "Approval lag", "MFA coverage"],
    layout: "governance",
    owners: ["Platform Admin", "Security", "Clinical Ops", "IT Service Desk"],
    quickActions: ["Invite user", "Create role", "Run health check"],
    seed: 35,
    title: "Admin Panel"
  }),
  profile: blueprint({
    accent: "blue",
    description: "Medical profile, personal activity, sessions, preferences, access, and trust signals.",
    detailLabels: ["Profile score", "Sessions", "Activity", "Security"],
    eyebrow: "User Profile",
    filters: ["Activity", "Sessions", "Clinical", "Security"],
    focus: "medical profile, activity, and active sessions",
    icon: UserRound,
    id: "profile",
    kpiLabels: ["Profile complete", "Open tasks", "Session age", "Trust score"],
    layout: "support",
    owners: ["Dr. Asha Mehta", "Security", "Clinical Apps", "Device Trust"],
    quickActions: ["Update profile", "Review sessions", "Download activity"],
    seed: 34,
    title: "User Profile"
  }),
  settings: blueprint({
    accent: "emerald",
    description: "Hospital configuration, theme, notifications, security, integrations, and policy controls.",
    detailLabels: ["Config health", "Theme", "Notifications", "Security"],
    eyebrow: "Settings",
    filters: ["Hospital", "Theme", "Security", "Notifications"],
    focus: "hospital configuration, security, theme, and notifications",
    icon: Settings,
    id: "settings",
    kpiLabels: ["Config health", "Open changes", "Review lag", "Security score"],
    layout: "governance",
    owners: ["Hospital Admin", "Security", "Design System", "Integrations"],
    quickActions: ["Save profile", "Rotate keys", "Test notification"],
    seed: 36,
    title: "Settings"
  }),
  "audit-log": blueprint({
    accent: "rose",
    description: "Security events, user activity, data changes, AI actions, and immutable evidence timelines.",
    detailLabels: ["Events", "Security", "User activity", "Changes"],
    eyebrow: "Audit Logs",
    filters: ["PHI access", "AI action", "Admin", "Export"],
    focus: "security events, user activity, and change tracking",
    icon: ShieldCheck,
    id: "audit-log",
    kpiLabels: ["Events indexed", "Risk events", "Review lag", "Trace coverage"],
    layout: "governance",
    owners: ["Compliance", "Security", "Privacy Office", "AI Governance"],
    quickActions: ["Export evidence", "Open investigation", "Create attestation"],
    seed: 36,
    title: "Audit Logs"
  }),
  "ai-insights": blueprint({
    accent: "cyan",
    description: "AI insights, explainability, prediction quality, operational opportunities, and drift monitoring.",
    detailLabels: ["Accuracy", "Insights", "Drift", "Approvals"],
    eyebrow: "AI Insights",
    filters: ["High impact", "Explainable", "Needs review", "Drift"],
    focus: "AI predictions, explainability, and operational insights",
    icon: Microscope,
    id: "ai-insights",
    kpiLabels: ["Insight accuracy", "Opportunities", "Review lag", "Model confidence"],
    layout: "support",
    owners: ["AI Office", "Operations", "Quality", "Clinical Safety"],
    quickActions: ["Approve insight", "Open explanation", "Export model card"],
    seed: 52,
    title: "AI Insights"
  }),
  "ai-agents": blueprint({
    accent: "violet",
    description: "AI agent dashboard for specialist agents, guardrails, task plans, autonomy, and handoffs.",
    detailLabels: ["Agent uptime", "Active plans", "Guardrails", "Handoffs"],
    eyebrow: "AI Agent Dashboard",
    filters: ["Executing", "Needs approval", "Clinical", "Business"],
    focus: "AI agents, tool use, guardrails, and operational autonomy",
    icon: Bot,
    id: "ai-agents",
    kpiLabels: ["Agent uptime", "Active plans", "Approval lag", "Guardrail pass"],
    layout: "support",
    owners: ["Bed Agent", "Safety Agent", "Revenue Agent", "Nurse Agent"],
    quickActions: ["Deploy agent", "Pause autonomy", "Review plan"],
    seed: 53,
    title: "AI Agents"
  }),
  help: blueprint({
    accent: "blue",
    description: "Help center for operators, clinicians, admins, AI workflows, escalation paths, and support tickets.",
    detailLabels: ["Open tickets", "SLA", "Articles", "Training"],
    eyebrow: "Help Center",
    filters: ["Clinical", "Admin", "AI", "Billing"],
    focus: "operator support, training, and escalation",
    icon: HelpCircle,
    id: "help",
    kpiLabels: ["Tickets solved", "Open requests", "First response", "CSAT"],
    layout: "support",
    owners: ["Support Desk", "Clinical Success", "Platform Team", "AI Safety"],
    quickActions: ["Create ticket", "Open guide", "Contact support"],
    seed: 33,
    title: "Help Center"
  }),
  documentation: blueprint({
    accent: "slate",
    description: "Documentation hub for APIs, workflows, digital twin, integrations, AI agents, and governance controls.",
    detailLabels: ["Docs health", "API refs", "Runbooks", "Changelog"],
    eyebrow: "Documentation",
    filters: ["API", "Workflow", "AI", "Admin"],
    focus: "documentation, API references, and operational runbooks",
    icon: BookOpen,
    id: "documentation",
    kpiLabels: ["Docs coverage", "Open edits", "Review lag", "Freshness"],
    layout: "support",
    owners: ["Platform Docs", "API Team", "Clinical Ops", "Security"],
    quickActions: ["Open API docs", "Create runbook", "Export PDF"],
    seed: 32,
    title: "Documentation"
  })
} satisfies Record<PageBlueprintKey, PageBlueprint>;

