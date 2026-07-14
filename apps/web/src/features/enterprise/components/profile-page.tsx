"use client";

import { Button } from "@hospitalos/ui";
import { BadgeCheck, CalendarClock, Mail, ShieldCheck, UserRound } from "lucide-react";

import { timeline } from "../data/mock-data";
import { ActivityFeed, PageHeader, StatusPill, SurfaceCard } from "./ui";

export function ProfilePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        actions={<Button variant="outline">Edit profile</Button>}
        description="Your clinical operations identity, role scope, command preferences, and recent platform activity."
        eyebrow="User profile"
        title="Dr. Asha Mehta"
      />

      <div className="grid gap-6 xl:grid-cols-[380px_minmax(0,1fr)]">
        <SurfaceCard>
          <div className="flex flex-col items-center text-center">
            <div className="flex size-24 items-center justify-center rounded-[8px] bg-[var(--hos-color-text)] text-3xl font-semibold text-[var(--hos-color-bg)]">
              AM
            </div>
            <h2 className="mt-4 text-xl font-semibold">Dr. Asha Mehta</h2>
            <p className="mt-1 text-sm text-[var(--hos-color-text-muted)]">Chief Medical Operations Officer</p>
            <StatusPill status="Command approver" tone="emerald" />
          </div>
          <div className="mt-6 space-y-3">
            {[
              { icon: Mail, label: "asha.mehta@hospitalos.ai" },
              { icon: ShieldCheck, label: "Clinical executive role" },
              { icon: CalendarClock, label: "Asia/Calcutta timezone" },
              { icon: BadgeCheck, label: "MFA and smart card enrolled" }
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div className="flex items-center gap-3 rounded-[8px] border border-[var(--hos-color-border)] p-3" key={item.label}>
                  <Icon aria-hidden="true" className="size-4 text-blue-600 dark:text-blue-300" />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              );
            })}
          </div>
        </SurfaceCard>

        <div className="space-y-6">
          <SurfaceCard>
            <div className="flex items-center gap-3">
              <UserRound aria-hidden="true" className="size-5 text-blue-600 dark:text-blue-300" />
              <h2 className="font-semibold text-[var(--hos-color-text)]">Command preferences</h2>
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {["Capacity alerts", "AI approvals", "Revenue exceptions"].map((preference) => (
                <div className="rounded-[8px] border border-[var(--hos-color-border)] bg-slate-50 p-4 dark:bg-slate-900/60" key={preference}>
                  <p className="font-semibold">{preference}</p>
                  <p className="mt-1 text-sm text-[var(--hos-color-text-muted)]">Push, email, and command feed</p>
                </div>
              ))}
            </div>
          </SurfaceCard>
          <ActivityFeed items={timeline} title="Recent activity" />
        </div>
      </div>
    </div>
  );
}
