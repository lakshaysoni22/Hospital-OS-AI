import {
  Activity,
  BedDouble,
  Bot,
  BrainCircuit,
  Building2,
  ChartNoAxesCombined,
  DatabaseZap,
  GitBranch,
  LockKeyhole,
  Network,
  RadioTower,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Waypoints
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  readonly href: string;
  readonly label: string;
}

export interface FeatureItem {
  readonly description: string;
  readonly icon: LucideIcon;
  readonly label: string;
}

export interface AgentItem {
  readonly focus: string;
  readonly name: string;
}

export interface ArchitectureItem {
  readonly description: string;
  readonly icon: LucideIcon;
  readonly label: string;
}

export const navItems = [
  { href: "#twin", label: "Digital Twin" },
  { href: "#features", label: "Platform" },
  { href: "#agents", label: "Agents" },
  { href: "#architecture", label: "Architecture" }
] satisfies readonly NavItem[];

export const featureItems = [
  {
    description: "Live hospital telemetry organized into a calm, executive-grade command surface.",
    icon: Activity,
    label: "Executive Command"
  },
  {
    description: "A spatial operating model for floors, units, rooms, equipment, and capacity signals.",
    icon: Building2,
    label: "AI Digital Twin"
  },
  {
    description: "Natural language operations for reports, load forecasting, and decision support.",
    icon: Sparkles,
    label: "AI Copilot"
  },
  {
    description: "Capacity, staffing, demand, and operational risk prepared for proactive action.",
    icon: ChartNoAxesCombined,
    label: "Predictive Intelligence"
  },
  {
    description: "Domain-specific agents coordinated around hospital operations, not generic chat.",
    icon: Bot,
    label: "Multi-Agent System"
  },
  {
    description: "An operating graph that links people, places, resources, events, and workflows.",
    icon: Waypoints,
    label: "Knowledge Graph"
  }
] satisfies readonly FeatureItem[];

export const agentItems = [
  { focus: "Hospital-wide reasoning", name: "Chief Agent" },
  { focus: "Queue pressure and triage load", name: "Emergency Agent" },
  { focus: "Critical care capacity", name: "ICU Agent" },
  { focus: "Availability and allocation", name: "Bed Agent" },
  { focus: "Roster and coverage signals", name: "Doctor Agent" },
  { focus: "Medication demand patterns", name: "Pharmacy Agent" },
  { focus: "Turnaround and bottlenecks", name: "Laboratory Agent" },
  { focus: "Operational resilience", name: "Cybersecurity Agent" }
] satisfies readonly AgentItem[];

export const philosophyItems = [
  {
    description: "A single operational picture that makes fragmentation visible.",
    icon: RadioTower,
    label: "Observe"
  },
  {
    description: "Anticipate pressure before it becomes a queue, shortage, or delay.",
    icon: BrainCircuit,
    label: "Predict"
  },
  {
    description: "Turn capacity, staffing, and resource signals into better decisions.",
    icon: BedDouble,
    label: "Optimize"
  },
  {
    description: "Coordinate repeatable workflows through governed AI agents.",
    icon: Stethoscope,
    label: "Automate"
  }
] satisfies readonly FeatureItem[];

export const architectureItems = [
  {
    description: "Business rules stay in backend services; React renders contract-backed state.",
    icon: ShieldCheck,
    label: "Backend-Driven Logic"
  },
  {
    description: "Typed contracts, SDKs, validation, and shared packages form the product substrate.",
    icon: GitBranch,
    label: "Shared Platform"
  },
  {
    description: "Operational events prepare the system for real-time workflows and agent coordination.",
    icon: Network,
    label: "Event Bus Ready"
  },
  {
    description: "Prepared for future LangGraph, MCP, retrieval, memory, and governed tool use.",
    icon: DatabaseZap,
    label: "AI Orchestration"
  },
  {
    description: "Enterprise boundaries designed for auditability, resilience, and secure scaling.",
    icon: LockKeyhole,
    label: "Enterprise Controls"
  }
] satisfies readonly ArchitectureItem[];

