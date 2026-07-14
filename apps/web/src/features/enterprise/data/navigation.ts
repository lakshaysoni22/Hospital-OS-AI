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
  LayoutDashboard,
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
import type { LucideIcon } from "lucide-react";

export interface NavigationItem {
  readonly href: string;
  readonly icon: LucideIcon;
  readonly label: string;
  readonly shortcut?: string;
}

export interface NavigationSection {
  readonly items: readonly NavigationItem[];
  readonly label: string;
}

export const navigationSections: readonly NavigationSection[] = [
  {
    label: "Command",
    items: [
      { href: "/dashboard", icon: LayoutDashboard, label: "Executive Dashboard", shortcut: "D" },
      { href: "/command-center", icon: Command, label: "Command Center", shortcut: "C" },
      { href: "/digital-twin", icon: Building2, label: "Digital Twin", shortcut: "T" },
      { href: "/copilot", icon: BrainCircuit, label: "AI Copilot", shortcut: "K" }
    ]
  },
  {
    label: "Clinical",
    items: [
      { href: "/patients", icon: Users, label: "Patients" },
      { href: "/doctors", icon: Stethoscope, label: "Doctors" },
      { href: "/nurses", icon: HeartPulse, label: "Nurses" },
      { href: "/emergency", icon: Activity, label: "Emergency" },
      { href: "/icu", icon: ClipboardCheck, label: "ICU" },
      { href: "/beds", icon: BedDouble, label: "Bed Management" }
    ]
  },
  {
    label: "Hospital Ops",
    items: [
      { href: "/pharmacy", icon: Pill, label: "Pharmacy" },
      { href: "/laboratory", icon: FlaskConical, label: "Laboratory" },
      { href: "/radiology", icon: Radiation, label: "Radiology" },
      { href: "/operation-theatre", icon: CalendarClock, label: "Operation Theatre" },
      { href: "/ambulances", icon: Ambulance, label: "Ambulances" },
      { href: "/inventory", icon: Warehouse, label: "Inventory" }
    ]
  },
  {
    label: "Business",
    items: [
      { href: "/billing", icon: BadgeDollarSign, label: "Billing" },
      { href: "/insurance", icon: ReceiptText, label: "Insurance" },
      { href: "/analytics", icon: FileBarChart, label: "Analytics" },
      { href: "/reports", icon: FileText, label: "Reports" }
    ]
  },
  {
    label: "Governance",
    items: [
      { href: "/notifications", icon: Bell, label: "Notifications" },
      { href: "/admin", icon: UserCog, label: "Admin Panel" },
      { href: "/profile", icon: UserRound, label: "User Profile" },
      { href: "/settings", icon: Settings, label: "Settings" },
      { href: "/audit-log", icon: ShieldCheck, label: "Audit Log" },
      { href: "/ai-insights", icon: Microscope, label: "AI Insights" },
      { href: "/ai-agents", icon: Bot, label: "AI Agents" },
      { href: "/help", icon: HelpCircle, label: "Help Center" },
      { href: "/documentation", icon: BookOpen, label: "Documentation" }
    ]
  }
] as const;

export const flatNavigation = navigationSections.flatMap((section) => section.items);

export function getNavigationItem(pathname: string): NavigationItem {
  return (
    flatNavigation.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`)) ??
    flatNavigation[0]!
  );
}
