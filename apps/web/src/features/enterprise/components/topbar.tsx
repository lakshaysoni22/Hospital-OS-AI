"use client";

import { Button } from "@hospitalos/ui";
import { Activity, Bell, Command, Menu, Search, ShieldCheck, Sparkles } from "lucide-react";

import { useUiStore } from "../stores/ui-store";
import { Breadcrumbs } from "./breadcrumbs";
import { ThemeToggle } from "./theme-toggle";

export function Topbar() {
  const setCommandPaletteOpen = useUiStore((state) => state.setCommandPaletteOpen);
  const setMobileSidebarOpen = useUiStore((state) => state.setMobileSidebarOpen);
  const setNotificationsOpen = useUiStore((state) => state.setNotificationsOpen);

  return (
    <header className="sticky top-0 z-20 border-b border-[var(--hos-color-border)] bg-[var(--hos-color-bg)]/78 px-4 py-3 backdrop-blur-2xl lg:px-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <button
            aria-label="Open navigation"
            className="flex size-10 items-center justify-center rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] shadow-sm backdrop-blur-xl lg:hidden"
            onClick={() => {
              setMobileSidebarOpen(true);
            }}
            type="button"
          >
            <Menu aria-hidden="true" className="size-5" />
          </button>
          <Breadcrumbs />
          <button
            className="group hidden min-w-[360px] items-center gap-3 rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] px-3 py-2 text-left text-sm text-[var(--hos-color-text-muted)] shadow-[0_14px_44px_rgba(15,23,42,0.06)] backdrop-blur-xl transition hover:border-blue-300/70 hover:shadow-[0_18px_60px_rgba(37,99,235,0.10)] xl:flex"
            onClick={() => {
              setCommandPaletteOpen(true);
            }}
            type="button"
          >
            <Search aria-hidden="true" className="size-4 text-blue-600 transition group-hover:scale-110 dark:text-blue-300" />
            Search patients, rooms, orders, agents
            <kbd className="ml-auto inline-flex items-center gap-1 rounded-[5px] border border-[var(--hos-color-border)] px-1.5 py-0.5 text-[10px]">
              <Command aria-hidden="true" className="size-3" />
              Ctrl K
            </kbd>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 rounded-[8px] border border-emerald-300/30 bg-emerald-500/10 px-3 py-2 text-sm font-semibold text-emerald-700 shadow-sm backdrop-blur-xl dark:text-emerald-200 lg:flex">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
            </span>
            Hospital sync online
          </div>
          <Button
            className="hidden h-10 px-3 sm:inline-flex"
            onClick={() => {
              setCommandPaletteOpen(true);
            }}
            variant="outline"
          >
            <Sparkles aria-hidden="true" className="size-4" />
            Ask AI
          </Button>
          <ThemeToggle />
          <button
            aria-label="Open notifications"
            className="relative flex size-10 items-center justify-center rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] text-[var(--hos-color-text)] shadow-sm backdrop-blur-xl transition hover:border-blue-300"
            onClick={() => {
              setNotificationsOpen(true);
            }}
            type="button"
          >
            <Bell aria-hidden="true" className="size-4" />
            <span className="absolute right-2 top-2 size-2 rounded-full bg-rose-500" />
          </button>
          <div className="hidden items-center gap-2 rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] px-3 py-2 shadow-sm backdrop-blur-xl md:flex">
            <span className="flex size-7 items-center justify-center rounded-[6px] bg-blue-500/10 text-blue-700 dark:text-blue-200">
              <ShieldCheck aria-hidden="true" className="size-4" />
            </span>
            <span className="text-sm font-medium text-[var(--hos-color-text)]">Dr. Asha Mehta</span>
            <Activity aria-hidden="true" className="size-3.5 text-emerald-600 dark:text-emerald-300" />
          </div>
        </div>
      </div>
    </header>
  );
}
