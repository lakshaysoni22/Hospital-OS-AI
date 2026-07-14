"use client";

import { Button, cn } from "@hospitalos/ui";
import { Bell, CheckCheck, X } from "lucide-react";

import { notifications } from "../data/mock-data";
import { useUiStore } from "../stores/ui-store";
import { StatusPill } from "./ui";

export function NotificationCenter() {
  const open = useUiStore((state) => state.notificationsOpen);
  const setOpen = useUiStore((state) => state.setNotificationsOpen);
  const addToast = useUiStore((state) => state.addToast);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[68] bg-slate-950/40 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="notification-title">
      <aside className="ml-auto flex h-full w-full max-w-md flex-col border-l border-[var(--hos-color-border)] bg-[var(--hos-color-surface)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--hos-color-border)] px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-[8px] bg-blue-500/10 text-blue-700 dark:text-blue-200">
              <Bell aria-hidden="true" className="size-4" />
            </span>
            <div>
              <h2 className="font-semibold text-[var(--hos-color-text)]" id="notification-title">
                Notification center
              </h2>
              <p className="text-sm text-[var(--hos-color-text-muted)]">Clinical and operational alerts.</p>
            </div>
          </div>
          <button
            aria-label="Close notification center"
            className="rounded-[6px] p-1.5 transition hover:bg-slate-100 dark:hover:bg-slate-800"
            onClick={() => {
              setOpen(false);
            }}
            type="button"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-5">
          <div className="space-y-3">
            {notifications.map((notification) => (
              <article
                className={cn(
                  "rounded-[8px] border border-[var(--hos-color-border)] bg-slate-50 p-4 dark:bg-slate-900/60",
                  notification.tone === "rose" ? "border-rose-300/40" : ""
                )}
                key={notification.id}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-[var(--hos-color-text)]">{notification.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[var(--hos-color-text-muted)]">{notification.body}</p>
                  </div>
                  <StatusPill status={notification.time} tone={notification.tone} />
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="border-t border-[var(--hos-color-border)] p-5">
          <Button
            className="w-full"
            onClick={() => {
              addToast({
                message: "All visible notifications are marked as acknowledged.",
                title: "Notifications updated",
                tone: "success"
              });
            }}
            variant="primary"
          >
            <CheckCheck aria-hidden="true" className="size-4" />
            Acknowledge all
          </Button>
        </div>
      </aside>
    </div>
  );
}
