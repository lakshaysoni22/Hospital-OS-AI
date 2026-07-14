"use client";

import { cn } from "@hospitalos/ui";
import { Activity, BrainCircuit, RadioTower } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { motion, useReducedMotion } from "framer-motion";

const DigitalTwinScene = dynamic(
  () => import("./digital-twin-scene").then((module) => module.DigitalTwinScene),
  {
    loading: () => <CanvasLoadingState />,
    ssr: false
  }
);

const analytics = [
  { icon: RadioTower, label: "Signal mesh", value: "Live" },
  { icon: Activity, label: "Emergency", value: "Active" },
  { icon: BrainCircuit, label: "AI pulse", value: "Synced" }
] as const;

export function DigitalTwinVisualization() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInViewport(containerRef);
  const isMobileFallback = useMediaQuery("(max-width: 639px)");
  const reducedMotion = useReducedMotion();
  const [hasEnteredView, setHasEnteredView] = useState(false);

  useEffect(() => {
    if (isInView) {
      setHasEnteredView(true);
    }
  }, [isInView]);

  const shouldLoadCanvas = hasEnteredView && !isMobileFallback;

  return (
    <motion.aside
      animate={{ opacity: 1, scale: 1, y: 0 }}
      aria-label="Interactive AI Digital Twin visualization"
      className="relative z-10 min-h-[520px] overflow-hidden lg:min-h-[660px] lg:pl-8"
      initial={{ opacity: 0, scale: 0.98, y: 22 }}
      ref={containerRef}
      transition={{ delay: 0.15, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute left-8 top-10 h-44 w-44 rounded-full bg-cyan-300/[0.16] blur-3xl" />
        <div className="absolute bottom-16 right-0 h-64 w-64 rounded-full bg-violet-400/[0.14] blur-3xl" />
        <div className="absolute inset-x-10 top-1/2 h-px bg-gradient-to-r from-transparent via-cyan-100/40 to-transparent" />
      </div>

      <div className="relative h-full min-h-[520px] lg:min-h-[660px]">
        <div className="absolute inset-0 overflow-hidden rounded-[30px] bg-slate-950 shadow-[0_30px_120px_rgba(2,6,23,0.42)]">
          {shouldLoadCanvas ? (
            <DigitalTwinScene active={isInView} reducedMotion={Boolean(reducedMotion)} />
          ) : (
            <MobileTwinFallback reducedMotion={Boolean(reducedMotion)} />
          )}
        </div>

        <div className="pointer-events-none absolute bottom-4 left-4 z-20 hidden max-w-[360px] grid-cols-3 gap-3 sm:bottom-6 sm:left-6 sm:grid">
          {analytics.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                animate={reducedMotion ? { y: 0 } : { y: [0, -5, 0] }}
                className="rounded-[18px] border border-white/10 bg-white/[0.075] p-3 shadow-2xl backdrop-blur-2xl"
                key={item.label}
                transition={{
                  delay: index * 0.18,
                  duration: 4.8,
                  ease: "easeInOut",
                  repeat: reducedMotion ? 0 : Infinity
                }}
              >
                <div className="text-white/48 flex items-center gap-2">
                  <Icon aria-hidden="true" className="text-cyan-100/72 size-4" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em]">
                    {item.label}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-white">{item.value}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.aside>
  );
}

function CanvasLoadingState() {
  return (
    <div className="flex h-full min-h-[520px] items-center justify-center bg-slate-950/40 lg:min-h-[660px]">
      <div className="text-white/64 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs font-semibold backdrop-blur-xl">
        Preparing AI twin
      </div>
    </div>
  );
}

interface MobileTwinFallbackProps {
  readonly reducedMotion: boolean;
}

function MobileTwinFallback({ reducedMotion }: MobileTwinFallbackProps) {
  const rooms = Array.from({ length: 18 }, (_, index) => index);

  return (
    <div className="relative flex h-full min-h-[520px] items-center justify-center overflow-hidden bg-slate-950/50 lg:min-h-[660px]">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:30px_30px]"
      />
      <motion.div
        animate={reducedMotion ? { y: 0 } : { y: [0, -8, 0] }}
        className="border-cyan-100/18 relative h-[280px] w-[82%] max-w-[380px] rounded-[26px] border bg-cyan-100/[0.06] p-5 shadow-[0_0_100px_rgba(34,211,238,0.20)]"
        transition={{ duration: 5.4, ease: "easeInOut", repeat: reducedMotion ? 0 : Infinity }}
      >
        <span className="absolute left-1/2 top-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/[0.16] blur-2xl" />
        <span className="absolute bottom-8 left-6 right-6 h-8 rounded-full bg-slate-900/80" />
        <span className="absolute left-10 top-12 h-28 w-24 rounded-[10px] border border-white/10 bg-white/[0.10]" />
        <span className="absolute left-36 top-8 h-40 w-28 rounded-[10px] border border-cyan-100/15 bg-cyan-100/[0.12]" />
        <span className="absolute right-12 top-20 h-24 w-24 rounded-[10px] border border-amber-100/15 bg-amber-100/[0.12]" />
        {rooms.slice(0, 9).map((room) => (
          <span
            className={cn(
              "absolute size-2 rounded-full border border-white/10 bg-cyan-100/70",
              room === 8 || room === 9 ? "bg-amber-300/[0.22]" : "",
              room === 14 ? "bg-rose-300/[0.22]" : ""
            )}
            key={room}
            style={{ left: `${22 + room * 7}%`, top: `${28 + (room % 3) * 17}%` }}
          />
        ))}
      </motion.div>
    </div>
  );
}

function useInViewport<TElement extends Element>(ref: RefObject<TElement | null>): boolean {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { rootMargin: "180px" }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [ref]);

  return isInView;
}

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);

    function handleChange() {
      setMatches(mediaQuery.matches);
    }

    handleChange();
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, [query]);

  return matches;
}
