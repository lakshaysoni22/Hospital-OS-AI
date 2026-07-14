"use client";

import { Button } from "@hospitalos/ui";
import { Bell, Menu, Search, ShieldCheck, Sparkles } from "lucide-react";

import { useUiStore } from "../stores/ui-store";
import { Breadcrumbs } from "./breadcrumbs";
import { ThemeToggle } from "./theme-toggle";

export function Topbar() {
  const setCommandPaletteOpen = useUiStore((state) => state.setCommandPaletteOpen);
  const setMobileSidebarOpen = useUiStore((state) => state.setMobileSidebarOpen);
  const setNotificationsOpen = useUiStore((state) => state.setNotificationsOpen);

  return (
    <header className="sticky top-0 z-20 border-b border-[var(--hos-color-border)] bg-[var(--hos-color-bg)]/82 px-4 py-3 backdrop-blur-2xl lg:px-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <button
            aria-label="Open navigation"
            className="flex size-10 items-center justify-center rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface)] lg:hidden"
            onClick={() => {
              setMobileSidebarOpen(true);
            }}
            type="button"
          >
            <Menu aria-hidden="true" className="size-5" />
          </button>
          <Breadcrumbs />
          <button
            className="hidden min-w-[320px] items-center gap-3 rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface)] px-3 py-2 text-left text-sm text-[var(--hos-color-text-muted)] shadow-sm transition hover:border-blue-300 xl:flex"
            onClick={() => {
              setCommandPaletteOpen(true);
            }}
            type="button"
          >
            <Search aria-hidden="true" className="size-4" />
            Search patients, rooms, orders, agents
            <kbd className="ml-auto rounded-[5px] border border-[var(--hos-color-border)] px-1.5 py-0.5 text-[10px]">
              Ctrl K
            </kbd>
          </button>
        </div>

        <div className="flex items-center gap-2">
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
            className="relative flex size-10 items-center justify-center rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface)] text-[var(--hos-color-text)] shadow-sm transition hover:border-blue-300"
            onClick={() => {
              setNotificationsOpen(true);
            }}
            type="button"
          >
            <Bell aria-hidden="true" className="size-4" />
            <span className="absolute right-2 top-2 size-2 rounded-full bg-rose-500" />
          </button>
          <div className="hidden items-center gap-2 rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface)] px-3 py-2 shadow-sm md:flex">
            <span className="flex size-7 items-center justify-center rounded-[6px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-200">
              <ShieldCheck aria-hidden="true" className="size-4" />
            </span>
            <span className="text-sm font-medium text-[var(--hos-color-text)]">Dr. Asha Mehta</span>
          </div>
        </div>
      </div>
    </header>
  );
}
