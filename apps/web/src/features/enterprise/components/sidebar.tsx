"use client";

import { cn } from "@hospitalos/ui";
import { Activity, BrainCircuit, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Route } from "next";

import { navigationSections } from "../data/navigation";
import { useUiStore } from "../stores/ui-store";

export function Sidebar() {
  const pathname = usePathname();
  const mobileSidebarOpen = useUiStore((state) => state.mobileSidebarOpen);
  const setMobileSidebarOpen = useUiStore((state) => state.setMobileSidebarOpen);

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm transition lg:hidden",
          mobileSidebarOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={() => {
          setMobileSidebarOpen(false);
        }}
      />
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 flex h-dvh w-[286px] flex-col border-r border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.96),rgba(2,6,23,0.98))] px-3 py-4 text-white shadow-2xl backdrop-blur-2xl transition-transform lg:sticky lg:z-30 lg:translate-x-0 lg:shadow-[18px_0_80px_rgba(15,23,42,0.10)]",
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <Link
          className="group flex items-center gap-3 rounded-[8px] border border-white/10 bg-white/[0.03] px-3 py-2.5 transition hover:border-cyan-300/30 hover:bg-white/[0.06]"
          href="/dashboard"
          onClick={() => {
            setMobileSidebarOpen(false);
          }}
        >
          <span className="relative flex size-10 items-center justify-center rounded-[8px] bg-white text-sm font-semibold text-slate-950 shadow-[0_18px_50px_rgba(96,165,250,0.22)]">
            <BrainCircuit aria-hidden="true" className="size-5" />
            <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.9)]" />
          </span>
          <span>
            <span className="block text-sm font-semibold text-white">HospitalOS AI</span>
            <span className="block text-xs text-slate-400">Digital Hospital Twin</span>
          </span>
        </Link>

        <div className="mt-5 min-h-0 flex-1 space-y-5 overflow-y-auto pr-1">
          {navigationSections.map((section) => (
            <nav aria-label={section.label} key={section.label}>
              <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                {section.label}
              </p>
              <div className="mt-2 space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

                  return (
                    <Link
                      className={cn(
                        "group relative flex items-center justify-between rounded-[8px] px-3 py-2.5 text-sm font-medium transition",
                        active
                          ? "bg-white text-slate-950 shadow-[0_18px_44px_rgba(96,165,250,0.18)]"
                          : "text-slate-400 hover:bg-white/[0.06] hover:text-white"
                      )}
                      href={item.href as Route}
                      key={item.href}
                      onClick={() => {
                        setMobileSidebarOpen(false);
                      }}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Icon aria-hidden="true" className="size-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {active ? (
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.9)]"
                        />
                      ) : null}
                      {item.shortcut ? (
                        <kbd
                          className={cn(
                            "hidden rounded-[5px] border px-1.5 py-0.5 text-[10px] sm:inline-flex",
                            active
                              ? "border-slate-200 bg-slate-100 text-slate-500"
                              : "border-white/10 text-slate-500"
                          )}
                        >
                          {item.shortcut}
                        </kbd>
                      ) : null}
                    </Link>
                  );
                })}
              </div>
            </nav>
          ))}
        </div>

        <div className="hos-aurora-border mt-4 rounded-[8px] border border-blue-300/20 bg-[linear-gradient(135deg,rgba(37,99,235,0.22),rgba(14,165,233,0.08))] p-3 text-sm shadow-[0_18px_60px_rgba(37,99,235,0.16)]">
          <div className="flex items-center justify-between gap-3">
            <p className="font-semibold text-blue-100">AI governance</p>
            <span className="flex items-center gap-1 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-2 py-1 text-[10px] font-semibold text-emerald-200">
              <Activity aria-hidden="true" className="size-3" />
              Live
            </span>
          </div>
          <p className="mt-2 leading-5 text-slate-400">
            99.98% agent uptime with policy-reviewed recommendations.
          </p>
          <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-cyan-200">
            <Sparkles aria-hidden="true" className="size-3.5" />
            Mission-control sync active
          </div>
        </div>
      </aside>
    </>
  );
}
