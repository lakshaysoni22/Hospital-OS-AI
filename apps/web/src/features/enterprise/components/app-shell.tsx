"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

import { CommandPalette } from "./command-palette";
import { NotificationCenter } from "./notification-center";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

interface AppShellProps {
  readonly children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-[var(--hos-color-bg)] text-[var(--hos-color-text)]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-56 bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.16),transparent_58%)]"
      />
      <div className="lg:grid lg:grid-cols-[286px_minmax(0,1fr)]">
        <Sidebar />
        <div className="relative z-10 min-w-0">
          <Topbar />
          <motion.main
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto w-full max-w-[1680px] px-4 py-6 lg:px-6 lg:py-8"
            initial={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {children}
          </motion.main>
        </div>
      </div>
      <CommandPalette />
      <NotificationCenter />
    </div>
  );
}
