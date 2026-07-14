"use client";

import { cn } from "@hospitalos/ui";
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
          "fixed left-0 top-0 z-50 flex h-dvh w-[286px] flex-col border-r border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] px-3 py-4 shadow-2xl backdrop-blur-2xl transition-transform lg:sticky lg:z-30 lg:translate-x-0 lg:shadow-none",
          mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <Link
          className="flex items-center gap-3 rounded-[8px] px-3 py-2 transition hover:bg-slate-100 dark:hover:bg-slate-900"
          href="/dashboard"
          onClick={() => {
            setMobileSidebarOpen(false);
          }}
        >
          <span className="flex size-10 items-center justify-center rounded-[8px] bg-[var(--hos-color-text)] text-sm font-semibold text-[var(--hos-color-bg)]">
            H
          </span>
          <span>
            <span className="block text-sm font-semibold text-[var(--hos-color-text)]">HospitalOS AI</span>
            <span className="block text-xs text-[var(--hos-color-text-muted)]">Digital Hospital Twin</span>
          </span>
        </Link>

        <div className="mt-5 min-h-0 flex-1 space-y-5 overflow-y-auto pr-1">
          {navigationSections.map((section) => (
            <nav aria-label={section.label} key={section.label}>
              <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--hos-color-text-muted)]">
                {section.label}
              </p>
              <div className="mt-2 space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

                  return (
                    <Link
                      className={cn(
                        "group flex items-center justify-between rounded-[8px] px-3 py-2.5 text-sm font-medium transition",
                        active
                          ? "bg-[var(--hos-color-text)] text-[var(--hos-color-bg)] shadow-sm"
                          : "text-[var(--hos-color-text-muted)] hover:bg-slate-100 hover:text-[var(--hos-color-text)] dark:hover:bg-slate-900"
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
                      {item.shortcut ? (
                        <kbd
                          className={cn(
                            "hidden rounded-[5px] border px-1.5 py-0.5 text-[10px] sm:inline-flex",
                            active
                              ? "border-white/20 bg-white/10 text-white/70"
                              : "border-[var(--hos-color-border)] text-[var(--hos-color-text-muted)]"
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

        <div className="mt-4 rounded-[8px] border border-blue-300/30 bg-blue-500/10 p-3 text-sm">
          <p className="font-semibold text-blue-700 dark:text-blue-200">AI governance</p>
          <p className="mt-1 leading-5 text-[var(--hos-color-text-muted)]">
            99.98% agent uptime with policy-reviewed recommendations.
          </p>
        </div>
      </aside>
    </>
  );
}
