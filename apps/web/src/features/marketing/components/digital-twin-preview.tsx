"use client";

import { cn } from "@hospitalos/ui";
import { Activity, ArrowUpRight, Building2, RadioTower } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

import { SectionHeading } from "./section-heading";

const floors = ["L1", "L2", "L3", "ICU", "ER"] as const;

const rooms = [
  { id: "A1", tone: "available", x: "9%", y: "21%" },
  { id: "A2", tone: "occupied", x: "28%", y: "17%" },
  { id: "B1", tone: "critical", x: "48%", y: "25%" },
  { id: "B2", tone: "available", x: "68%", y: "19%" },
  { id: "C1", tone: "occupied", x: "18%", y: "51%" },
  { id: "C2", tone: "available", x: "39%", y: "55%" },
  { id: "D1", tone: "critical", x: "61%", y: "50%" },
  { id: "D2", tone: "occupied", x: "78%", y: "57%" }
] as const;

const toneClass = {
  available: "border-emerald-300/70 bg-emerald-400/20 shadow-emerald-400/20",
  critical: "border-red-300/80 bg-red-400/25 shadow-red-400/30",
  occupied: "border-amber-300/70 bg-amber-300/20 shadow-amber-300/20"
} as const;

export function DigitalTwinPreview() {
  const [activeFloor, setActiveFloor] = useState<(typeof floors)[number]>("ICU");
  const [activeRoom, setActiveRoom] = useState("B1");

  return (
    <section className="px-5 py-24 sm:px-8 lg:px-10" id="twin">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
        <SectionHeading
          description="A live, spatial model of the hospital designed for leaders and operators who need to see pressure before it becomes a crisis."
          eyebrow="AI Digital Twin"
          title="The hospital becomes a living operational model."
        />

        <motion.div
          className="relative overflow-hidden rounded-[28px] border border-[var(--hos-color-border)] bg-[linear-gradient(145deg,color-mix(in_srgb,var(--hos-color-surface)_84%,transparent),color-mix(in_srgb,var(--hos-color-accent)_10%,transparent))] p-4 shadow-[0_24px_80px_rgba(15,23,42,0.16)] backdrop-blur-2xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, margin: "-120px" }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_10%,rgba(96,165,250,0.22),transparent_26rem)]" />
          <div className="relative rounded-[20px] border border-white/[0.18] bg-slate-950 p-4 text-white shadow-2xl">
            <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-[12px] bg-cyan-400/[0.12] text-cyan-200">
                  <Building2 aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Digital Twin Preview</p>
                  <p className="text-xs text-white/[0.52]">Spatial intelligence layer</p>
                </div>
              </div>
              <div className="flex gap-2 overflow-x-auto">
                {floors.map((floor) => (
                  <button
                    className={cn(
                      "h-8 rounded-full border px-3 text-xs font-semibold transition",
                      activeFloor === floor
                        ? "border-cyan-300/70 bg-cyan-300/[0.16] text-cyan-100"
                        : "border-white/10 bg-white/5 text-white/[0.56] hover:text-white"
                    )}
                    key={floor}
                    onClick={() => setActiveFloor(floor)}
                    type="button"
                  >
                    {floor}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative mt-4 aspect-[1.2] min-h-[340px] overflow-hidden rounded-[18px] border border-white/10 bg-[radial-gradient(circle_at_50%_35%,rgba(34,211,238,0.16),transparent_16rem),linear-gradient(135deg,#020617,#0f172a)] sm:aspect-[1.55]">
              <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:28px_28px]" />
              <motion.div
                animate={{ rotateX: 59, rotateZ: -34, y: [0, -8, 0] }}
                className="absolute left-[8%] top-[20%] h-[62%] w-[84%] rounded-[18px] border border-cyan-300/[0.38] bg-cyan-200/[0.08] shadow-[0_0_80px_rgba(34,211,238,0.18)]"
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="absolute inset-x-[8%] top-[24%] h-px bg-cyan-200/[0.42]" />
                <div className="absolute inset-x-[12%] top-[58%] h-px bg-cyan-200/30" />
                <div className="absolute bottom-[12%] left-[23%] top-[11%] w-px bg-cyan-200/[0.34]" />
                <div className="absolute bottom-[16%] right-[28%] top-[8%] w-px bg-cyan-200/[0.26]" />
              </motion.div>

              {rooms.map((room) => (
                <button
                  aria-label={`Room ${room.id}`}
                  className={cn(
                    "absolute z-10 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[14px] border text-xs font-semibold shadow-2xl transition hover:scale-110",
                    toneClass[room.tone],
                    activeRoom === room.id ? "ring-2 ring-cyan-200/80" : ""
                  )}
                  key={room.id}
                  onClick={() => setActiveRoom(room.id)}
                  style={{ left: room.x, top: room.y }}
                  type="button"
                >
                  {room.id}
                  {room.tone === "critical" ? (
                    <span className="absolute inset-0 animate-ping rounded-[14px] border border-red-300/50" />
                  ) : null}
                </button>
              ))}

              <div className="absolute bottom-4 left-4 right-4 grid gap-3 sm:grid-cols-3">
                {[
                  ["Signal", "Real-time"],
                  ["Model", activeFloor],
                  ["Focus", activeRoom]
                ].map(([label, value]) => (
                  <div
                    className="rounded-[14px] border border-white/10 bg-white/[0.08] p-3 backdrop-blur-xl"
                    key={label}
                  >
                    <p className="text-[11px] uppercase tracking-[0.16em] text-white/40">{label}</p>
                    <p className="mt-1 text-sm font-semibold">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <PreviewMetric icon={RadioTower} label="Operational state" value="Streaming" />
              <PreviewMetric icon={Activity} label="AI reading" value="Pressure aware" />
              <PreviewMetric icon={ArrowUpRight} label="Decision path" value="Backend owned" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

interface PreviewMetricProps {
  readonly icon: LucideIcon;
  readonly label: string;
  readonly value: string;
}

function PreviewMetric({ icon: Icon, label, value }: PreviewMetricProps) {
  return (
    <div className="rounded-[16px] border border-white/10 bg-white/[0.06] p-4">
      <div className="flex items-center gap-2 text-white/[0.48]">
        <Icon aria-hidden="true" className="size-4" />
        <span className="text-xs">{label}</span>
      </div>
      <p className="mt-2 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}
