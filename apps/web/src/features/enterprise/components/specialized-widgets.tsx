"use client";

import { Button, cn } from "@hospitalos/ui";
import { motion, useReducedMotion } from "framer-motion";
import {
  Ambulance,
  Bot,
  CheckCircle2,
  CircleDot,
  MapPin,
  Mic,
  Pause,
  Send,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { useState } from "react";

import { ambulanceUnits, type ActivityItem } from "../data/mock-data";
import { useUiStore } from "../stores/ui-store";
import { AiAvatar } from "./ai-avatar";
import { StatusPill, SurfaceCard } from "./ui";

export function MapPlaceholder() {
  const reduceMotion = useReducedMotion();

  return (
    <SurfaceCard className="overflow-hidden">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold text-[var(--hos-color-text)]">Ambulance map</h2>
          <p className="mt-1 text-sm text-[var(--hos-color-text-muted)]">Live EMS units, receiving bays, and route risk.</p>
        </div>
        <StatusPill status="Map layer ready" tone="blue" />
      </div>
      <div className="relative mt-5 h-[360px] overflow-hidden rounded-[8px] border border-[var(--hos-color-border)] bg-[linear-gradient(135deg,rgba(15,23,42,0.92),rgba(8,47,73,0.82))] text-white shadow-[inset_0_1px_rgba(255,255,255,0.08)]">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-70 [background-image:linear-gradient(rgba(125,211,252,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(125,211,252,0.14)_1px,transparent_1px)] [background-size:34px_34px]"
        />
        <motion.div
          animate={reduceMotion ? { scale: 1, opacity: 0.78 } : { scale: [1, 1.07, 1], opacity: [0.78, 1, 0.78] }}
          aria-hidden="true"
          className="absolute left-[10%] right-[10%] top-[58%] h-px origin-left bg-gradient-to-r from-cyan-300/0 via-cyan-300/70 to-emerald-300/0"
          transition={reduceMotion ? { duration: 0 } : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[8px] border border-blue-300/40 bg-blue-500/15 text-blue-100 shadow-xl backdrop-blur-xl">
          <MapPin aria-hidden="true" className="size-7" />
        </div>
        {ambulanceUnits.map((unit) => (
          <motion.div
            animate={reduceMotion ? { x: 0, y: 0 } : { x: [0, unit.id.endsWith("1") ? 8 : -7, 0], y: [0, unit.id.endsWith("2") ? -6 : 5, 0] }}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-[8px] border border-white/10 bg-white/10 px-3 py-2 shadow-xl backdrop-blur-xl"
            key={unit.id}
            style={{ left: `${unit.x}%`, top: `${unit.y}%` }}
            transition={reduceMotion ? { duration: 0 } : { duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="flex items-center gap-2">
              <Ambulance aria-hidden="true" className="size-4 text-rose-600 dark:text-rose-300" />
              <span className="text-sm font-semibold text-white">{unit.id}</span>
              <span className="text-xs text-slate-300">{unit.eta}</span>
            </div>
            <p className="mt-1 max-w-[170px] text-xs text-slate-300">{unit.status}</p>
          </motion.div>
        ))}
      </div>
    </SurfaceCard>
  );
}

export function ChatInterface() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "I am monitoring bed pressure, ER arrivals, ICU step-down readiness, and payer-risk queues. What would you like to optimize?"
    },
    {
      role: "user",
      text: "Summarize the next two hours for emergency and ICU."
    },
    {
      role: "assistant",
      text: "Emergency is trending toward a 94% triage load by 18:00. ICU can release 4 beds if respiratory therapy reviews two rooms before 17:40."
    }
  ]);
  const [draft, setDraft] = useState("");

  return (
    <SurfaceCard className="flex min-h-[620px] flex-col">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--hos-color-border)] pb-4">
        <div className="flex items-center gap-3">
          <AiAvatar mode="speaking" showLabel={false} size="sm" />
          <div>
            <h2 className="font-semibold text-[var(--hos-color-text)]">AI Copilot</h2>
            <p className="text-sm text-[var(--hos-color-text-muted)]">Context-aware operational assistant.</p>
          </div>
        </div>
        <StatusPill status="Grounded" tone="emerald" />
      </div>

      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto py-5">
        {messages.map((message, index) => (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}
            initial={{ opacity: 0, y: 8 }}
            key={`${message.role}-${index}`}
          >
            <div
              className={cn(
                "max-w-[82%] rounded-[8px] px-4 py-3 text-sm leading-6 shadow-sm",
                message.role === "user"
                  ? "bg-[var(--hos-color-text)] text-[var(--hos-color-bg)]"
                  : "border border-[var(--hos-color-border)] bg-slate-50 text-[var(--hos-color-text)] dark:bg-slate-900/70"
              )}
            >
              {message.text}
            </div>
          </motion.div>
        ))}
      </div>

      <form
        className="flex items-end gap-3 border-t border-[var(--hos-color-border)] pt-4"
        onSubmit={(event) => {
          event.preventDefault();

          if (!draft.trim()) {
            return;
          }

          setMessages((current) => [
            ...current,
            { role: "user", text: draft.trim() },
            {
              role: "assistant",
              text: "I will prioritize that against clinical risk, capacity pressure, and governance policy before recommending actions."
            }
          ]);
          setDraft("");
        }}
      >
        <textarea
          className="max-h-36 min-h-11 flex-1 resize-none rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface)] px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
          onChange={(event) => {
            setDraft(event.target.value);
          }}
          placeholder="Ask about capacity, patients, revenue, safety, or agents..."
          value={draft}
        />
        <Button className="size-11 p-0" type="submit">
          <Send aria-hidden="true" className="size-4" />
          <span className="sr-only">Send message</span>
        </Button>
      </form>
    </SurfaceCard>
  );
}

export function VoiceAssistant() {
  const [listening, setListening] = useState(false);
  const addToast = useUiStore((state) => state.addToast);

  return (
    <SurfaceCard className="bg-[linear-gradient(135deg,rgba(8,145,178,0.10),rgba(37,99,235,0.08)),var(--hos-color-surface)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-semibold text-[var(--hos-color-text)]">Voice assistant</h2>
          <p className="mt-1 text-sm leading-6 text-[var(--hos-color-text-muted)]">
            Hands-free command mode for triage, rounds, and executive huddles.
          </p>
        </div>
        <StatusPill status={listening ? "Listening" : "Standby"} tone={listening ? "emerald" : "slate"} />
      </div>
      <button
        className={cn(
          "mx-auto mt-8 flex size-28 items-center justify-center rounded-full border shadow-[0_22px_70px_rgba(37,99,235,0.18)] transition",
          listening
            ? "border-emerald-300/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-200"
            : "border-blue-300/40 bg-blue-500/10 text-blue-700 dark:text-blue-200"
        )}
        onClick={() => {
          setListening((current) => !current);
          addToast({
            message: listening ? "Voice session paused." : "Voice assistant is listening for command context.",
            title: "Voice assistant",
            tone: listening ? "info" : "success"
          });
        }}
        type="button"
      >
        {listening ? <AiAvatar mode="listening" showLabel={false} size="lg" /> : <Mic aria-hidden="true" className="size-10" />}
      </button>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Button variant="outline">
          <Pause aria-hidden="true" className="size-4" />
          Hold command
        </Button>
        <Button variant="outline">
          <ShieldCheck aria-hidden="true" className="size-4" />
          Require attestation
        </Button>
      </div>
    </SurfaceCard>
  );
}

export function AgentGrid() {
  const agents = [
    { name: "Bed Agent", status: "Executing", autonomy: "Recommend + reserve", tone: "blue" },
    { name: "Safety Agent", status: "Escalating", autonomy: "Human approval", tone: "rose" },
    { name: "Revenue Agent", status: "Reviewing", autonomy: "Autofix low-risk", tone: "violet" },
    { name: "Nurse Agent", status: "Balancing", autonomy: "Suggest staffing", tone: "emerald" },
    { name: "Emergency Agent", status: "Predicting", autonomy: "Surge protocol", tone: "amber" },
    { name: "Supply Agent", status: "Forecasting", autonomy: "Draft orders", tone: "cyan" }
  ] as const;

  return (
    <SurfaceCard>
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold text-[var(--hos-color-text)]">AI agent mesh</h2>
          <p className="mt-1 text-sm text-[var(--hos-color-text-muted)]">Specialized agents with governed autonomy.</p>
        </div>
        <StatusPill status="6 active" tone="violet" />
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {agents.map((agent, index) => (
          <motion.article
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[8px] border border-[var(--hos-color-border)] bg-slate-50/80 p-4 shadow-sm backdrop-blur-xl dark:bg-slate-900/60"
            initial={{ opacity: 0, y: 10 }}
            key={agent.name}
            transition={{ delay: index * 0.04, duration: 0.28 }}
            whileHover={{ y: -3 }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-[8px] bg-blue-500/10 text-blue-700 dark:text-blue-200">
                  <Bot aria-hidden="true" className="size-4" />
                </span>
                <div>
                  <h3 className="font-semibold text-[var(--hos-color-text)]">{agent.name}</h3>
                  <p className="text-sm text-[var(--hos-color-text-muted)]">{agent.autonomy}</p>
                </div>
              </div>
              <StatusPill status={agent.status} tone={agent.tone} />
            </div>
          </motion.article>
        ))}
      </div>
    </SurfaceCard>
  );
}

export function AuditStream({ items }: { readonly items: readonly ActivityItem[] }) {
  return (
    <SurfaceCard>
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-semibold text-[var(--hos-color-text)]">Audit stream</h2>
          <p className="mt-1 text-sm text-[var(--hos-color-text-muted)]">PHI access, AI actions, and administrative events.</p>
        </div>
        <StatusPill status="Immutable" tone="emerald" />
      </div>
      <div className="mt-5 space-y-3">
        {items.map((item, index) => (
          <motion.div
            animate={{ opacity: 1, x: 0 }}
            className="flex items-start gap-3 rounded-[8px] border border-[var(--hos-color-border)] bg-slate-50/80 p-4 shadow-sm backdrop-blur-xl dark:bg-slate-900/60"
            initial={{ opacity: 0, x: 10 }}
            key={`${item.actor}-${index}`}
            transition={{ delay: index * 0.035, duration: 0.28 }}
          >
            <CircleDot aria-hidden="true" className="mt-1 size-4 text-blue-600 dark:text-blue-300" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold text-[var(--hos-color-text)]">{item.actor}</p>
                <span className="text-xs text-[var(--hos-color-text-muted)]">{item.time}</span>
              </div>
              <p className="mt-1 text-sm leading-6 text-[var(--hos-color-text-muted)]">{item.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </SurfaceCard>
  );
}

export function InsightBriefs() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {[
        "Discharge before noon is the highest-leverage action for ICU capacity.",
        "Radiology report turnaround predicts a downstream billing delay unless STAT reads are rebalanced.",
        "Nursing pressure is concentrated in two skill groups, not total headcount."
      ].map((brief) => (
        <SurfaceCard className="hos-aurora-border bg-[linear-gradient(135deg,rgba(37,99,235,0.10),rgba(5,150,105,0.07)),var(--hos-color-surface-elevated)]" key={brief}>
          <Sparkles aria-hidden="true" className="size-5 text-blue-600 dark:text-blue-300" />
          <p className="mt-4 text-sm font-semibold leading-6 text-[var(--hos-color-text)]">{brief}</p>
          <div className="mt-4 flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-200">
            <CheckCircle2 aria-hidden="true" className="size-4" />
            Explainability attached
          </div>
        </SurfaceCard>
      ))}
    </div>
  );
}
