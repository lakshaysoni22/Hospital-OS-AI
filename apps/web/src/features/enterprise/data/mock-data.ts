export type StatusTone = "blue" | "cyan" | "emerald" | "amber" | "rose" | "violet" | "slate";

export interface KpiMetric {
  readonly delta: string;
  readonly label: string;
  readonly tone: StatusTone;
  readonly trend: readonly number[];
  readonly value: string;
}

export interface ChartDatum {
  readonly label: string;
  readonly predicted: number;
  readonly value: number;
}

export interface ActivityItem {
  readonly actor: string;
  readonly detail: string;
  readonly time: string;
  readonly tone: StatusTone;
}

export interface AiRecommendation {
  readonly confidence: string;
  readonly impact: string;
  readonly recommendation: string;
  readonly title: string;
}

export interface TableColumn {
  readonly key: keyof TableRecord;
  readonly label: string;
}

export interface TableRecord {
  readonly id: string;
  readonly meta: string;
  readonly name: string;
  readonly owner: string;
  readonly priority: string;
  readonly status: string;
  readonly updated: string;
}

export interface ModuleConfig {
  readonly accent: StatusTone;
  readonly activity: readonly ActivityItem[];
  readonly ai: readonly AiRecommendation[];
  readonly chart: readonly ChartDatum[];
  readonly description: string;
  readonly emptyState: {
    readonly action: string;
    readonly description: string;
    readonly title: string;
  };
  readonly eyebrow: string;
  readonly id: string;
  readonly kpis: readonly KpiMetric[];
  readonly table: {
    readonly columns: readonly TableColumn[];
    readonly rows: readonly TableRecord[];
    readonly title: string;
  };
  readonly title: string;
  readonly workflow: readonly string[];
}

export interface HospitalRoom {
  readonly beds: number;
  readonly heat: number;
  readonly id: string;
  readonly occupied: number;
  readonly status: "active" | "critical" | "ready" | "stable" | "watch";
  readonly zone: string;
}

export interface HospitalFloor {
  readonly id: string;
  readonly label: string;
  readonly occupancy: number;
  readonly rooms: readonly HospitalRoom[];
}

export interface AmbulanceUnit {
  readonly crew: string;
  readonly eta: string;
  readonly id: string;
  readonly status: string;
  readonly x: number;
  readonly y: number;
}

const columns = [
  { key: "name", label: "Record" },
  { key: "status", label: "Status" },
  { key: "owner", label: "Owner" },
  { key: "priority", label: "Priority" },
  { key: "updated", label: "Updated" }
] satisfies readonly TableColumn[];

export const executiveKpis = [
  { label: "Network occupancy", value: "86.4%", delta: "+4.8% vs baseline", tone: "blue", trend: [62, 66, 70, 73, 78, 82, 86] },
  { label: "AI risk avoided", value: "31", delta: "12 critical escalations", tone: "emerald", trend: [18, 21, 20, 24, 27, 29, 31] },
  { label: "Emergency wait", value: "08m", delta: "-19m from yesterday", tone: "cyan", trend: [31, 28, 23, 20, 16, 11, 8] },
  { label: "Revenue integrity", value: "97.2%", delta: "$418K protected", tone: "violet", trend: [86, 87, 89, 91, 93, 95, 97] }
] satisfies readonly KpiMetric[];

export const occupancyTrend = [
  { label: "06:00", predicted: 72, value: 68 },
  { label: "09:00", predicted: 78, value: 74 },
  { label: "12:00", predicted: 83, value: 82 },
  { label: "15:00", predicted: 88, value: 86 },
  { label: "18:00", predicted: 91, value: 89 },
  { label: "21:00", predicted: 86, value: 84 }
] satisfies readonly ChartDatum[];

export const departmentLoad = [
  { label: "ER", predicted: 94, value: 91 },
  { label: "ICU", predicted: 89, value: 87 },
  { label: "OT", predicted: 76, value: 72 },
  { label: "Ward", predicted: 84, value: 80 },
  { label: "Lab", predicted: 68, value: 61 },
  { label: "Rx", predicted: 73, value: 69 }
] satisfies readonly ChartDatum[];

export const commandSignals = [
  {
    area: "Emergency intake",
    action: "Open surge protocol B and divert 2 low-acuity arrivals to Green Pod.",
    load: "94%",
    status: "Surge watch",
    tone: "rose"
  },
  {
    area: "ICU step-down",
    action: "Prepare 4 monitored beds on Floor 5 before 18:20.",
    load: "87%",
    status: "Capacity tight",
    tone: "amber"
  },
  {
    area: "Pharmacy",
    action: "Release ceftriaxone batch after automated cold-chain validation.",
    load: "69%",
    status: "Controlled",
    tone: "emerald"
  },
  {
    area: "Ambulance grid",
    action: "Reposition Unit A-12 to north entrance for predicted trauma case.",
    load: "76%",
    status: "Optimizing",
    tone: "blue"
  }
] as const;

export const timeline = [
  { actor: "AI Bed Agent", detail: "Matched 6 discharge-ready patients to post-acute workflow.", time: "2 min", tone: "emerald" },
  { actor: "Chief Nursing Agent", detail: "Detected 14% staffing pressure in ICU pod 2.", time: "8 min", tone: "amber" },
  { actor: "Revenue Agent", detail: "Flagged 9 claim edits before submission.", time: "14 min", tone: "violet" },
  { actor: "Safety Agent", detail: "Escalated radiology contrast allergy conflict.", time: "21 min", tone: "rose" }
] satisfies readonly ActivityItem[];

export const notifications = [
  {
    id: "n-1",
    title: "ICU discharge sequence ready",
    body: "Four patients meet transfer criteria after physician review.",
    time: "Now",
    tone: "emerald"
  },
  {
    id: "n-2",
    title: "Ambulance A-07 delayed",
    body: "Traffic model suggests 11-minute delay on south corridor.",
    time: "4m",
    tone: "amber"
  },
  {
    id: "n-3",
    title: "Audit policy updated",
    body: "Medication override review now requires dual attestation.",
    time: "18m",
    tone: "blue"
  },
  {
    id: "n-4",
    title: "Radiology queue risk",
    body: "CT backlog may breach stroke pathway SLA in 24 minutes.",
    time: "24m",
    tone: "rose"
  }
] as const;

export const aiRecommendations = [
  {
    title: "Prevent ER congestion",
    recommendation: "Move two float nurses to triage for the next 90 minutes.",
    impact: "12 minute wait reduction",
    confidence: "93%"
  },
  {
    title: "Protect ICU throughput",
    recommendation: "Prioritize respiratory therapy review for rooms 504 and 508.",
    impact: "4 beds released",
    confidence: "88%"
  },
  {
    title: "Reduce pharmacy rework",
    recommendation: "Batch high-risk medication verification before evening peak.",
    impact: "21 orders accelerated",
    confidence: "91%"
  }
] satisfies readonly AiRecommendation[];

function makeTrend(seed: number): readonly number[] {
  return [seed, seed + 5, seed + 2, seed + 9, seed + 11, seed + 15, seed + 17];
}

function makeChart(seed: number): readonly ChartDatum[] {
  return ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((label, index) => ({
    label,
    predicted: seed + index * 4 + 9,
    value: seed + index * 3 + (index % 2 === 0 ? 4 : 7)
  }));
}

function makeKpis(seed: number, labels: readonly [string, string, string, string]): readonly KpiMetric[] {
  return [
    { label: labels[0], value: `${seed + 34}%`, delta: "+6.2% optimized", tone: "blue", trend: makeTrend(seed) },
    { label: labels[1], value: `${seed + 12}`, delta: "AI reviewed", tone: "emerald", trend: makeTrend(seed - 6) },
    { label: labels[2], value: `${Math.max(4, 38 - seed)}m`, delta: "-11m cycle time", tone: "cyan", trend: makeTrend(seed - 12) },
    { label: labels[3], value: `${seed + 58}%`, delta: "SLA adherence", tone: "violet", trend: makeTrend(seed + 4) }
  ];
}

function makeRows(prefix: string, owners: readonly string[]): readonly TableRecord[] {
  return owners.map((owner, index) => ({
    id: `${prefix}-${index + 1}`,
    meta: index % 2 === 0 ? "AI matched" : "Human review",
    name: `${prefix} workflow ${index + 1}`,
    owner,
    priority: index === 0 ? "Critical" : index === 1 ? "High" : "Routine",
    status: index === 0 ? "Escalated" : index === 1 ? "In progress" : "Stable",
    updated: index === 0 ? "2m ago" : index === 1 ? "11m ago" : "34m ago"
  }));
}

function makeModule(config: {
  readonly accent: StatusTone;
  readonly description: string;
  readonly eyebrow: string;
  readonly id: string;
  readonly kpiLabels: readonly [string, string, string, string];
  readonly owners: readonly string[];
  readonly seed: number;
  readonly title: string;
  readonly workflow: readonly string[];
}): ModuleConfig {
  return {
    accent: config.accent,
    activity: timeline,
    ai: aiRecommendations,
    chart: makeChart(config.seed),
    description: config.description,
    emptyState: {
      action: "Create protocol",
      description: "Filtered views with no active records still keep the AI readiness model visible.",
      title: "No matching operational records"
    },
    eyebrow: config.eyebrow,
    id: config.id,
    kpis: makeKpis(config.seed, config.kpiLabels),
    table: {
      columns,
      rows: makeRows(config.title, config.owners),
      title: `${config.title} worklist`
    },
    title: config.title,
    workflow: config.workflow
  };
}

export const moduleConfigs = {
  patients: makeModule({
    accent: "blue",
    description: "Unified longitudinal patient operations with acuity, discharge readiness, and AI risk flags.",
    eyebrow: "Patient module",
    id: "patients",
    kpiLabels: ["Care plan sync", "Open tasks", "Avg wait", "Consent coverage"],
    owners: ["Care Navigation", "Ward 5A", "Discharge Desk", "Quality Team"],
    seed: 42,
    title: "Patients",
    workflow: ["Triage", "Care plan", "Diagnostics", "Discharge"]
  }),
  doctors: makeModule({
    accent: "emerald",
    description: "Physician roster intelligence with consult load, handoffs, and clinical decision support.",
    eyebrow: "Doctor module",
    id: "doctors",
    kpiLabels: ["Consult coverage", "Open consults", "Handoff lag", "Credential compliance"],
    owners: ["Dr. Rao", "Dr. Chen", "Medical Affairs", "Nocturnist Pod"],
    seed: 50,
    title: "Doctors",
    workflow: ["Rounds", "Consults", "Orders", "Handoff"]
  }),
  nurses: makeModule({
    accent: "cyan",
    description: "Nursing command layer for assignments, workload balancing, and escalation prevention.",
    eyebrow: "Nurse module",
    id: "nurses",
    kpiLabels: ["Assignment fit", "Open rounds", "Response lag", "Skill coverage"],
    owners: ["Charge Nurse ICU", "Ward 3B", "Float Pool", "Nursing Office"],
    seed: 46,
    title: "Nurses",
    workflow: ["Assign", "Round", "Escalate", "Document"]
  }),
  emergency: makeModule({
    accent: "rose",
    description: "Real-time emergency dashboard for arrival prediction, triage pressure, and trauma pathways.",
    eyebrow: "Emergency dashboard",
    id: "emergency",
    kpiLabels: ["Triage load", "Incoming cases", "Door-to-doc", "SLA protection"],
    owners: ["ER Pod Red", "Triage Lead", "Trauma Bay", "Security Desk"],
    seed: 58,
    title: "Emergency",
    workflow: ["Arrival", "Triage", "Stabilize", "Admit"]
  }),
  icu: makeModule({
    accent: "amber",
    description: "ICU capacity and acuity dashboard with ventilator demand, step-down prediction, and risk scoring.",
    eyebrow: "ICU dashboard",
    id: "icu",
    kpiLabels: ["Critical occupancy", "Vent alerts", "Review lag", "Step-down confidence"],
    owners: ["ICU Pod 1", "Respiratory Team", "Intensivist Desk", "Rapid Response"],
    seed: 54,
    title: "ICU",
    workflow: ["Assess", "Stabilize", "Wean", "Transfer"]
  }),
  beds: makeModule({
    accent: "blue",
    description: "Bed management cockpit for live occupancy, cleaning queues, transfers, and discharge velocity.",
    eyebrow: "Bed management",
    id: "beds",
    kpiLabels: ["Occupancy", "Transfer queue", "Cleaning lag", "Throughput"],
    owners: ["Bed Desk", "EVS Team", "Ward 4C", "Discharge Lounge"],
    seed: 48,
    title: "Bed Management",
    workflow: ["Reserve", "Clean", "Assign", "Transfer"]
  }),
  pharmacy: makeModule({
    accent: "violet",
    description: "Medication operations with queue intelligence, stock risk, cold-chain audit, and safety checks.",
    eyebrow: "Pharmacy",
    id: "pharmacy",
    kpiLabels: ["Verification SLA", "Risk orders", "Fill time", "Stock confidence"],
    owners: ["Main Pharmacy", "Clinical Rx", "Cold Chain", "Oncology Rx"],
    seed: 44,
    title: "Pharmacy",
    workflow: ["Verify", "Prepare", "Dispense", "Reconcile"]
  }),
  laboratory: makeModule({
    accent: "emerald",
    description: "Laboratory workflow intelligence for specimens, analyzer queues, and critical result escalation.",
    eyebrow: "Laboratory",
    id: "laboratory",
    kpiLabels: ["Specimen flow", "Critical values", "TAT", "Analyzer uptime"],
    owners: ["Core Lab", "Microbiology", "Phlebotomy", "Pathology"],
    seed: 40,
    title: "Laboratory",
    workflow: ["Collect", "Process", "Validate", "Report"]
  }),
  radiology: makeModule({
    accent: "cyan",
    description: "Radiology command surface for modality queues, protocoling, contrast safety, and reporting SLAs.",
    eyebrow: "Radiology",
    id: "radiology",
    kpiLabels: ["Modality use", "STAT reads", "Scan wait", "Report SLA"],
    owners: ["CT Suite", "MRI Desk", "Radiologist Pool", "Transport"],
    seed: 43,
    title: "Radiology",
    workflow: ["Protocol", "Scan", "Read", "Notify"]
  }),
  "operation-theatre": makeModule({
    accent: "amber",
    description: "Operating theatre schedule intelligence with room turnover, anesthesia readiness, and case risk.",
    eyebrow: "Operation Theatre",
    id: "operation-theatre",
    kpiLabels: ["Room use", "Cases today", "Turnover", "On-time starts"],
    owners: ["OR 1", "Anesthesia", "Sterile Core", "Surgery Scheduling"],
    seed: 45,
    title: "Operation Theatre",
    workflow: ["Pre-op", "Anesthesia", "Procedure", "PACU"]
  }),
  ambulances: makeModule({
    accent: "rose",
    description: "Ambulance tracking UI with ETA prediction, geofence status, and hospital bay readiness.",
    eyebrow: "Ambulance tracking",
    id: "ambulances",
    kpiLabels: ["Fleet readiness", "Incoming runs", "ETA variance", "Bay readiness"],
    owners: ["A-07", "A-12", "EMS Dispatch", "ER Bay Lead"],
    seed: 47,
    title: "Ambulances",
    workflow: ["Dispatch", "Route", "Receive", "Clear"]
  }),
  billing: makeModule({
    accent: "violet",
    description: "Revenue operations with pre-bill edits, payment status, charge capture, and denial prevention.",
    eyebrow: "Billing",
    id: "billing",
    kpiLabels: ["Clean claims", "Open edits", "Cycle time", "Capture rate"],
    owners: ["Revenue Desk", "Coding Team", "Cash Office", "Denials Pod"],
    seed: 49,
    title: "Billing",
    workflow: ["Capture", "Code", "Submit", "Collect"]
  }),
  insurance: makeModule({
    accent: "blue",
    description: "Insurance coordination for eligibility, authorization, claim intelligence, and payer workflows.",
    eyebrow: "Insurance",
    id: "insurance",
    kpiLabels: ["Auth coverage", "Payer tasks", "Approval lag", "Claim quality"],
    owners: ["Prior Auth", "Payer Desk", "Case Management", "Claims Team"],
    seed: 41,
    title: "Insurance",
    workflow: ["Verify", "Authorize", "Submit", "Appeal"]
  }),
  inventory: makeModule({
    accent: "emerald",
    description: "Inventory control with predictive stock risk, device availability, PAR levels, and vendor signals.",
    eyebrow: "Inventory",
    id: "inventory",
    kpiLabels: ["Stock confidence", "At-risk SKUs", "Reorder lag", "PAR accuracy"],
    owners: ["Central Store", "Cath Lab", "Procurement", "Biomedical"],
    seed: 39,
    title: "Inventory",
    workflow: ["Track", "Replenish", "Audit", "Forecast"]
  }),
  notifications: makeModule({
    accent: "amber",
    description: "Notification center for clinical, operational, revenue, and governance events.",
    eyebrow: "Notification center",
    id: "notifications",
    kpiLabels: ["Acknowledged", "Open alerts", "Median response", "Routing accuracy"],
    owners: ["Command Desk", "ICU Lead", "Revenue Ops", "Safety Office"],
    seed: 37,
    title: "Notifications",
    workflow: ["Receive", "Route", "Acknowledge", "Resolve"]
  }),
  admin: makeModule({
    accent: "slate",
    description: "Admin panel for roles, permissions, agent policy, tenant configuration, and access governance.",
    eyebrow: "Admin panel",
    id: "admin",
    kpiLabels: ["Policy health", "Open requests", "Approval lag", "MFA coverage"],
    owners: ["Platform Admin", "Security", "Clinical Ops", "IT Service Desk"],
    seed: 35,
    title: "Admin Panel",
    workflow: ["Request", "Approve", "Provision", "Audit"]
  }),
  "audit-log": makeModule({
    accent: "rose",
    description: "Audit log viewer for policy events, PHI access, AI recommendations, and administrative changes.",
    eyebrow: "Audit log viewer",
    id: "audit-log",
    kpiLabels: ["Events indexed", "Risk events", "Review lag", "Trace coverage"],
    owners: ["Compliance", "Security", "Privacy Office", "AI Governance"],
    seed: 36,
    title: "Audit Log",
    workflow: ["Capture", "Classify", "Review", "Attest"]
  }),
  "ai-insights": makeModule({
    accent: "cyan",
    description: "AI insights page with prediction quality, explainability, operational opportunities, and model drift.",
    eyebrow: "AI Insights",
    id: "ai-insights",
    kpiLabels: ["Insight accuracy", "Opportunities", "Review lag", "Model confidence"],
    owners: ["AI Office", "Operations", "Quality", "Clinical Safety"],
    seed: 52,
    title: "AI Insights",
    workflow: ["Detect", "Explain", "Approve", "Measure"]
  }),
  "ai-agents": makeModule({
    accent: "violet",
    description: "AI Agent dashboard for specialist agents, guardrails, handoffs, and operational autonomy levels.",
    eyebrow: "AI Agent dashboard",
    id: "ai-agents",
    kpiLabels: ["Agent uptime", "Active plans", "Approval lag", "Guardrail pass"],
    owners: ["Bed Agent", "Safety Agent", "Revenue Agent", "Nurse Agent"],
    seed: 53,
    title: "AI Agents",
    workflow: ["Observe", "Plan", "Recommend", "Execute"]
  })
} satisfies Record<string, ModuleConfig>;

export const hospitalFloors: readonly HospitalFloor[] = [
  {
    id: "floor-7",
    label: "Floor 7",
    occupancy: 91,
    rooms: [
      { id: "ICU-701", beds: 8, occupied: 8, zone: "ICU", status: "critical", heat: 96 },
      { id: "ICU-702", beds: 8, occupied: 7, zone: "ICU", status: "watch", heat: 84 },
      { id: "Step-714", beds: 12, occupied: 10, zone: "Step-down", status: "stable", heat: 68 }
    ]
  },
  {
    id: "floor-5",
    label: "Floor 5",
    occupancy: 82,
    rooms: [
      { id: "Ward-518", beds: 16, occupied: 13, zone: "Medicine", status: "stable", heat: 61 },
      { id: "Ward-524", beds: 18, occupied: 16, zone: "Surgery", status: "watch", heat: 76 },
      { id: "Iso-510", beds: 6, occupied: 4, zone: "Isolation", status: "stable", heat: 49 }
    ]
  },
  {
    id: "floor-2",
    label: "Floor 2",
    occupancy: 77,
    rooms: [
      { id: "OT-2A", beds: 1, occupied: 1, zone: "OT", status: "active", heat: 82 },
      { id: "OT-2B", beds: 1, occupied: 0, zone: "OT", status: "ready", heat: 28 },
      { id: "PACU-208", beds: 10, occupied: 8, zone: "PACU", status: "watch", heat: 73 }
    ]
  },
  {
    id: "floor-1",
    label: "Floor 1",
    occupancy: 88,
    rooms: [
      { id: "ER-101", beds: 14, occupied: 13, zone: "Emergency", status: "critical", heat: 97 },
      { id: "Trauma-1", beds: 4, occupied: 3, zone: "Trauma", status: "active", heat: 87 },
      { id: "Amb-Bay", beds: 6, occupied: 4, zone: "Ambulance", status: "watch", heat: 69 }
    ]
  }
] as const;

export const ambulanceUnits: readonly AmbulanceUnit[] = [
  { id: "A-07", crew: "Singh / Patel", eta: "11m", status: "Inbound stroke alert", x: 68, y: 34 },
  { id: "A-12", crew: "Morgan / Reed", eta: "04m", status: "North bay staging", x: 42, y: 62 },
  { id: "A-18", crew: "Iyer / Shah", eta: "22m", status: "Returning available", x: 22, y: 46 }
] as const;
