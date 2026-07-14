"use client";

import { cn } from "@hospitalos/ui";
import { Bot, CircleDot } from "lucide-react";
import { motion } from "framer-motion";

import { agentItems } from "../content";
import { SectionHeading } from "./section-heading";

export function AgentConstellation() {
  return (
    <section className="px-5 py-24 sm:px-8 lg:px-10" id="agents">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-950 p-5 text-white shadow-[0_28px_90px_rgba(15,23,42,0.20)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_44%,rgba(34,211,238,0.22),transparent_22rem)]" />
          <div className="relative z-10 grid gap-3 sm:hidden">
            {agentItems.map((agent) => (
              <div className="rounded-[18px] border border-white/10 bg-white/[0.08] p-4" key={agent.name}>
                <div className="flex items-center gap-2">
                  <CircleDot aria-hidden="true" className="size-3 text-cyan-200" />
                  <p className="text-sm font-semibold">{agent.name}</p>
                </div>
                <p className="mt-2 text-xs leading-5 text-white/[0.56]">{agent.focus}</p>
              </div>
            ))}
          </div>

          <div className="relative hidden min-h-[560px] sm:block">
            <motion.div
              animate={{ rotate: 360 }}
              className="absolute left-1/2 top-1/2 size-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/[0.12]"
              transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              animate={{ rotate: -360 }}
              className="absolute left-1/2 top-1/2 size-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.08]"
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            />

            <div className="absolute left-1/2 top-1/2 z-10 flex size-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-cyan-200/[0.28] bg-cyan-300/[0.12] text-center shadow-[0_0_80px_rgba(34,211,238,0.25)] backdrop-blur-xl">
              <Bot aria-hidden="true" className="size-8 text-cyan-100" />
              <span className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/[0.68]">
                Chief
              </span>
            </div>

            {agentItems.map((agent, index) => {
              const angle = (index / agentItems.length) * Math.PI * 2 - Math.PI / 2;
              const radius = index % 2 === 0 ? 205 : 162;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;
              const leftOperator = x >= 0 ? "+" : "-";
              const topOperator = y >= 0 ? "+" : "-";

              return (
                <motion.div
                  className="absolute z-20 w-[148px] -translate-x-1/2 -translate-y-1/2"
                  initial={{ opacity: 0 }}
                  key={agent.name}
                  style={{
                    left: `calc(50% ${leftOperator} ${Math.abs(x)}px)`,
                    top: `calc(50% ${topOperator} ${Math.abs(y)}px)`
                  }}
                  transition={{ delay: index * 0.06, duration: 0.5 }}
                  viewport={{ once: true }}
                  whileInView={{ opacity: 1 }}
                >
                  <div
                    className={cn(
                      "rounded-[18px] border border-white/10 bg-white/[0.08] p-3 shadow-xl backdrop-blur-xl",
                      index % 3 === 0 ? "bg-cyan-300/10" : ""
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <CircleDot aria-hidden="true" className="size-3 text-cyan-200" />
                      <p className="text-xs font-semibold">{agent.name}</p>
                    </div>
                    <p className="mt-2 text-[11px] leading-5 text-white/[0.52]">{agent.focus}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <SectionHeading
          description="HospitalOS AI is designed around specialized operational agents coordinated by a Chief Agent, with every action governed by backend contracts and enterprise controls."
          eyebrow="AI Agents"
          title="Specialized intelligence for every operational domain."
        />
      </div>
    </section>
  );
}
