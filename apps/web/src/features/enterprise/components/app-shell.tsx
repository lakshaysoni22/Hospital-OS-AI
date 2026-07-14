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
    <div className="min-h-dvh bg-[var(--hos-color-bg)] text-[var(--hos-color-text)]">
      <div className="lg:grid lg:grid-cols-[286px_minmax(0,1fr)]">
        <Sidebar />
        <div className="min-w-0">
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
