"use client";

import { cn } from "@hospitalos/ui";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Info, ShieldAlert, X } from "lucide-react";
import { useEffect } from "react";

import { useUiStore, type ToastTone } from "../stores/ui-store";

const toastToneClasses: Record<ToastTone, string> = {
  danger: "border-rose-300/50 bg-rose-50 text-rose-950 dark:bg-rose-950/80 dark:text-rose-50",
  info: "border-blue-300/50 bg-blue-50 text-blue-950 dark:bg-blue-950/80 dark:text-blue-50",
  success:
    "border-emerald-300/50 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/80 dark:text-emerald-50",
  warning:
    "border-amber-300/60 bg-amber-50 text-amber-950 dark:bg-amber-950/80 dark:text-amber-50"
};

const toastIcons = {
  danger: ShieldAlert,
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle
} satisfies Record<ToastTone, typeof Info>;

export function ToastViewport() {
  const toasts = useUiStore((state) => state.toasts);
  const dismissToast = useUiStore((state) => state.dismissToast);

  useEffect(() => {
    if (toasts.length === 0) {
      return;
    }

    const timers = toasts.map((toast) =>
      window.setTimeout(() => {
        dismissToast(toast.id);
      }, 5200)
    );

    return () => {
      timers.forEach(window.clearTimeout);
    };
  }, [dismissToast, toasts]);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-4 right-4 z-[80] flex w-[min(420px,calc(100vw-2rem))] flex-col gap-3"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const Icon = toastIcons[toast.tone];

          return (
            <motion.div
              animate={{ opacity: 1, x: 0, scale: 1 }}
              className={cn(
                "pointer-events-auto rounded-[8px] border p-4 shadow-[0_24px_80px_rgba(15,23,42,0.18)] backdrop-blur-2xl",
                toastToneClasses[toast.tone]
              )}
              exit={{ opacity: 0, x: 18, scale: 0.98 }}
              initial={{ opacity: 0, x: 18, scale: 0.98 }}
              key={toast.id}
              role="status"
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-start gap-3">
                <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">{toast.title}</p>
                  <p className="mt-1 text-sm opacity-75">{toast.message}</p>
                </div>
                <button
                  aria-label={`Dismiss ${toast.title}`}
                  className="rounded-[6px] p-1 opacity-70 transition hover:bg-black/5 hover:opacity-100 dark:hover:bg-white/10"
                  onClick={() => {
                    dismissToast(toast.id);
                  }}
                  type="button"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
