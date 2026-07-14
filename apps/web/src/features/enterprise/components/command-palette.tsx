"use client";

import { cn } from "@hospitalos/ui";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { flatNavigation } from "../data/navigation";
import { useUiStore } from "../stores/ui-store";
import { AiAvatar } from "./ai-avatar";

export function CommandPalette() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const open = useUiStore((state) => state.commandPaletteOpen);
  const setOpen = useUiStore((state) => state.setCommandPaletteOpen);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }

      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [setOpen]);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    if (!normalized) {
      return flatNavigation.slice(0, 8);
    }

    return flatNavigation.filter((item) => item.label.toLowerCase().includes(normalized)).slice(0, 8);
  }, [query]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[75] bg-slate-950/60 p-4 backdrop-blur-xl"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="command-title"
        >
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="hos-aurora-border mx-auto mt-[10vh] w-full max-w-2xl overflow-hidden rounded-[8px] border border-white/10 bg-[var(--hos-color-surface-elevated)] shadow-[0_30px_120px_rgba(0,0,0,0.32)] backdrop-blur-2xl"
            exit={{ opacity: 0, scale: 0.98, y: 10 }}
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
          >
            <div className="flex items-center gap-3 border-b border-[var(--hos-color-border)] px-4 py-3">
              <AiAvatar mode={query ? "thinking" : "idle"} showLabel={false} size="sm" />
              <Search aria-hidden="true" className="size-5 text-[var(--hos-color-text-muted)]" />
              <input
                autoFocus
                className="min-w-0 flex-1 bg-transparent text-base text-[var(--hos-color-text)] outline-none placeholder:text-[var(--hos-color-text-muted)]"
                onChange={(event) => {
                  setQuery(event.target.value);
                }}
                placeholder="Search modules, agents, workflows..."
                value={query}
              />
              <button
                aria-label="Close command palette"
                className="rounded-[6px] p-1.5 transition hover:bg-slate-100 dark:hover:bg-slate-800"
                onClick={() => {
                  setOpen(false);
                }}
                type="button"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </div>
            <h2 className="sr-only" id="command-title">
              Command palette
            </h2>
            <div className="max-h-[420px] overflow-y-auto p-2">
              {results.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.button
                    className={cn(
                      "flex w-full items-center gap-3 rounded-[8px] px-3 py-3 text-left transition",
                      index === 0 ? "bg-blue-500/10 shadow-sm" : "hover:bg-slate-100 dark:hover:bg-slate-900"
                    )}
                    key={item.href}
                    onClick={() => {
                      setOpen(false);
                      router.push(item.href as Route);
                    }}
                    type="button"
                    whileHover={{ x: 3 }}
                  >
                    <span className="flex size-9 items-center justify-center rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface)]">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-[var(--hos-color-text)]">{item.label}</span>
                      <span className="block text-sm text-[var(--hos-color-text-muted)]">{item.href}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="size-4 text-[var(--hos-color-text-muted)]" />
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
