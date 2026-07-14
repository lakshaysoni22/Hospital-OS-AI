"use client";

import { cn } from "@hospitalos/ui";
import { motion, useReducedMotion } from "framer-motion";
import { BrainCircuit, HeartPulse, Mic, Sparkles } from "lucide-react";

type AiAvatarMode = "idle" | "thinking" | "listening" | "speaking";

const modeCopy: Record<AiAvatarMode, string> = {
  idle: "Monitoring",
  listening: "Listening",
  speaking: "Responding",
  thinking: "Thinking"
};

interface AiAvatarProps {
  readonly className?: string;
  readonly mode?: AiAvatarMode;
  readonly showLabel?: boolean;
  readonly size?: "sm" | "md" | "lg";
}

export function AiAvatar({ className, mode = "idle", showLabel = true, size = "md" }: AiAvatarProps) {
  const reduceMotion = useReducedMotion();
  const active = mode !== "idle";
  const iconSize = size === "lg" ? "size-8" : size === "sm" ? "size-4" : "size-6";

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <motion.div
        animate={reduceMotion ? { y: 0, scale: 1 } : { y: [0, -3, 0], scale: active ? [1, 1.02, 1] : [1, 1.01, 1] }}
        aria-label={`HospitalOS AI avatar ${modeCopy[mode].toLowerCase()}`}
        className={cn(
          "relative flex shrink-0 items-center justify-center rounded-full border border-cyan-300/30 bg-[radial-gradient(circle_at_42%_28%,rgba(255,255,255,0.96),rgba(125,211,252,0.24)_34%,rgba(37,99,235,0.10)_64%,rgba(15,23,42,0.20))] shadow-[0_26px_80px_rgba(37,99,235,0.22)]",
          size === "lg" ? "size-24" : size === "sm" ? "size-11" : "size-16"
        )}
        role="img"
        transition={reduceMotion ? { duration: 0 } : { duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.span
          animate={reduceMotion ? { opacity: 0.28, scale: 1 } : { opacity: active ? [0.22, 0.62, 0.22] : [0.16, 0.34, 0.16], scale: [0.9, 1.22, 0.9] }}
          aria-hidden="true"
          className="absolute inset-[-10px] rounded-full border border-cyan-300/30"
          transition={reduceMotion ? { duration: 0 } : { duration: mode === "speaking" ? 1.25 : 2.7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.span
          animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
          aria-hidden="true"
          className="absolute inset-1 rounded-full border border-transparent border-t-blue-400/60 border-r-cyan-300/40"
          transition={reduceMotion ? { duration: 0 } : { duration: 12, repeat: Infinity, ease: "linear" }}
        />
        <BrainCircuit aria-hidden="true" className={cn(iconSize, "relative z-10 text-blue-700 dark:text-blue-100")} />
        <motion.span
          animate={reduceMotion ? { opacity: 1, scaleY: 1 } : { opacity: [1, 1, 0.12, 1], scaleY: [1, 1, 0.08, 1] }}
          aria-hidden="true"
          className="absolute left-[34%] top-[35%] h-1.5 w-1 rounded-full bg-slate-950/80 dark:bg-white/90"
          transition={reduceMotion ? { duration: 0 } : { duration: 4.2, repeat: Infinity, times: [0, 0.92, 0.95, 1] }}
        />
        <motion.span
          animate={reduceMotion ? { opacity: 1, scaleY: 1 } : { opacity: [1, 1, 0.12, 1], scaleY: [1, 1, 0.08, 1] }}
          aria-hidden="true"
          className="absolute right-[34%] top-[35%] h-1.5 w-1 rounded-full bg-slate-950/80 dark:bg-white/90"
          transition={reduceMotion ? { duration: 0 } : { duration: 4.2, repeat: Infinity, times: [0, 0.92, 0.95, 1] }}
        />
        <motion.span
          animate={reduceMotion ? { scaleX: 1 } : { scaleX: mode === "speaking" ? [0.78, 1.2, 0.64, 1.08] : [0.86, 1, 0.86] }}
          aria-hidden="true"
          className="absolute bottom-[27%] h-1 w-[30%] origin-center rounded-full bg-blue-700/70 dark:bg-blue-100/80"
          transition={reduceMotion ? { duration: 0 } : { duration: mode === "speaking" ? 0.82 : 2.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
      {showLabel ? (
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-[var(--hos-color-text)]">HospitalOS AI</p>
            <span className="relative flex size-2">
              <span className={cn("absolute inline-flex size-full rounded-full opacity-55", active ? "animate-ping bg-cyan-400" : "bg-emerald-400")} />
              <span className={cn("relative inline-flex size-2 rounded-full", active ? "bg-cyan-400" : "bg-emerald-500")} />
            </span>
          </div>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-[var(--hos-color-text-muted)]">
            {mode === "listening" ? <Mic aria-hidden="true" className="size-3" /> : mode === "thinking" ? <Sparkles aria-hidden="true" className="size-3" /> : <HeartPulse aria-hidden="true" className="size-3" />}
            {modeCopy[mode]} clinical command context
          </p>
        </div>
      ) : null}
    </div>
  );
}
