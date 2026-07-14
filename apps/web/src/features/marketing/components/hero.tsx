"use client";

import { Badge, buttonVariants, cn } from "@hospitalos/ui";
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Network,
  RadioTower,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import Image from "next/image";
import type { PointerEvent } from "react";
import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring
} from "framer-motion";

import { DigitalTwinVisualization } from "./digital-twin-visualization";

const trustIndicators = ["Backend-owned logic", "Shared contracts", "Event-ready AI"];

const heroMetrics = [
  {
    detail: "Observe, predict, optimize, automate",
    label: "operating modes",
    value: "4"
  },
  {
    detail: "Chief, ICU, emergency, bed and staff intelligence",
    label: "agent domains",
    value: "10"
  },
  {
    detail: "One intelligence layer over hospital operations",
    label: "command layer",
    value: "1"
  }
] as const;

const statusChips = [
  { icon: RadioTower, label: "Live signal graph", tone: "cyan" },
  { icon: BrainCircuit, label: "AI agents ready", tone: "violet" },
  { icon: ShieldCheck, label: "Governed decisions", tone: "emerald" }
] as const;

const toneClasses = {
  cyan: "border-cyan-200/70 bg-cyan-300/[0.18] text-cyan-100 shadow-cyan-300/20",
  emerald: "border-emerald-200/70 bg-emerald-300/[0.18] text-emerald-100 shadow-emerald-300/20",
  violet: "border-violet-200/70 bg-violet-300/[0.18] text-violet-100 shadow-violet-300/20"
} as const;

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const pointerX = useMotionValue(54);
  const pointerY = useMotionValue(44);
  const smoothX = useSpring(pointerX, { damping: 32, stiffness: 150 });
  const smoothY = useSpring(pointerY, { damping: 32, stiffness: 150 });
  const spotlight = useMotionTemplate`radial-gradient(circle at ${smoothX}% ${smoothY}%, rgba(56, 189, 248, 0.24), transparent 32rem)`;

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (shouldReduceMotion) {
      return;
    }

    const bounds = heroRef.current?.getBoundingClientRect();

    if (!bounds) {
      return;
    }

    pointerX.set(((event.clientX - bounds.left) / bounds.width) * 100);
    pointerY.set(((event.clientY - bounds.top) / bounds.height) * 100);
  }

  return (
    <section
      aria-label="HospitalOS AI hero"
      className="relative min-h-[100svh] overflow-hidden bg-slate-950 pt-28 text-white sm:pt-32"
      id="top"
      onPointerMove={handlePointerMove}
      ref={heroRef}
    >
      <Image
        alt=""
        aria-hidden="true"
        className="saturate-125 absolute inset-0 -z-20 h-full w-full object-cover opacity-[0.26]"
        fill
        priority
        sizes="100vw"
        src="/images/hospitalos-ai-hero.png"
      />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_18%,rgba(20,184,166,0.18),transparent_28rem),radial-gradient(circle_at_78%_24%,rgba(99,102,241,0.18),transparent_30rem),linear-gradient(180deg,rgba(2,6,23,0.76),#020617_72%,var(--hos-color-bg)_100%)]" />
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ background: spotlight }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-cyan-200/50 to-transparent"
      />

      <div className="mx-auto grid min-h-[calc(100svh-7rem)] max-w-7xl gap-12 px-5 pb-14 sm:px-8 lg:grid-cols-[0.94fr_1.06fr] lg:items-center lg:px-10">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 max-w-3xl pt-8 lg:pt-0"
          initial={{ opacity: 0, y: 22 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <Badge className="border-white/15 bg-white/[0.08] text-white shadow-[0_18px_60px_rgba(15,23,42,0.32)]">
            <Sparkles aria-hidden="true" className="mr-2 size-3.5 text-cyan-200" />
            Not an HMS. AI hospital infrastructure.
          </Badge>

          <h1 className="mt-8 max-w-4xl text-balance text-5xl font-semibold leading-[0.95] tracking-[0] text-white sm:text-6xl lg:text-7xl xl:text-8xl">
            The AI Operating System for Modern Hospitals.
          </h1>

          <p className="mt-7 max-w-2xl text-pretty text-base leading-8 text-white/70 sm:text-lg">
            HospitalOS AI turns fragmented hospital operations into a live digital twin, coordinated
            by specialized agents and governed by backend contracts.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              className={cn(
                buttonVariants({ size: "lg", variant: "primary" }),
                "h-[52px] rounded-[10px] bg-white px-6 text-black shadow-[0_18px_44px_rgba(255,255,255,0.18)] hover:bg-white/90"
              )}
              href="#cta"
            >
              Request executive preview
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "h-[52px] rounded-[10px] border-white/[0.18] bg-white/[0.07] px-6 text-white shadow-[0_18px_44px_rgba(15,23,42,0.26)] hover:bg-white/[0.13]"
              )}
              href="#twin"
            >
              View digital twin
              <Network aria-hidden="true" className="size-4" />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {trustIndicators.map((indicator) => (
              <span
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-2 text-xs font-medium text-white/[0.68] backdrop-blur-xl"
                key={indicator}
              >
                <CheckCircle2 aria-hidden="true" className="size-3.5 text-emerald-200" />
                {indicator}
              </span>
            ))}
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {heroMetrics.map((metric, index) => (
              <HeroMetric index={index} key={metric.label} metric={metric} />
            ))}
          </div>

          <div className="pointer-events-none mt-8 grid gap-3 sm:grid-cols-3 lg:absolute lg:-right-10 lg:top-10 lg:mt-0 lg:w-[310px] lg:grid-cols-1">
            {statusChips.map((chip, index) => (
              <StatusChip
                chip={chip}
                index={index}
                key={chip.label}
                reducedMotion={shouldReduceMotion}
              />
            ))}
          </div>
        </motion.div>

        <DigitalTwinVisualization />
      </div>
    </section>
  );
}

interface HeroMetricProps {
  readonly index: number;
  readonly metric: (typeof heroMetrics)[number];
}

function HeroMetric({ index, metric }: HeroMetricProps) {
  return (
    <motion.div
      className="rounded-[18px] border border-white/10 bg-white/[0.06] p-4 shadow-[0_20px_50px_rgba(2,6,23,0.20)] backdrop-blur-2xl"
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      transition={{ delay: 0.22 + index * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
    >
      <p className="text-3xl font-semibold leading-none tracking-[0] text-white sm:text-4xl">
        {metric.value}
      </p>
      <p className="mt-3 text-sm font-semibold text-white/[0.82]">{metric.label}</p>
      <p className="mt-2 text-xs leading-5 text-white/[0.46]">{metric.detail}</p>
    </motion.div>
  );
}

interface StatusChipProps {
  readonly chip: (typeof statusChips)[number];
  readonly index: number;
  readonly reducedMotion: boolean | null;
}

function StatusChip({ chip, index, reducedMotion }: StatusChipProps) {
  const Icon = chip.icon;

  return (
    <motion.div
      animate={reducedMotion ? { y: 0 } : { y: [0, -7, 0] }}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold shadow-2xl backdrop-blur-2xl",
        toneClasses[chip.tone]
      )}
      initial={{ opacity: 0, x: 18 }}
      transition={{
        delay: 0.48 + index * 0.08,
        duration: reducedMotion ? 0.3 : 4.8,
        ease: "easeInOut",
        repeat: reducedMotion ? 0 : Infinity
      }}
      whileInView={{ opacity: 1, x: 0 }}
    >
      <Icon aria-hidden="true" className="size-3.5" />
      {chip.label}
    </motion.div>
  );
}
