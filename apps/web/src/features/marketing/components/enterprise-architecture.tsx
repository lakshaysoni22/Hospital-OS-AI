"use client";

import { Badge } from "@hospitalos/ui";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import { architectureItems } from "../content";
import { SectionHeading } from "./section-heading";

export function EnterpriseArchitecture() {
  return (
    <section className="px-5 py-24 sm:px-8 lg:px-10" id="architecture">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <SectionHeading
            description="The foundation is intentionally API-first and backend-driven, so future AI capabilities can scale without scattering logic through the interface."
            eyebrow="Enterprise Architecture"
            title="Built like infrastructure, presented like magic."
          />

          <div className="relative rounded-[28px] border border-[var(--hos-color-border)] bg-slate-950 p-5 text-white shadow-[0_28px_90px_rgba(15,23,42,0.22)]">
            <div className="absolute inset-0 rounded-[28px] bg-[radial-gradient(circle_at_12%_20%,rgba(96,165,250,0.18),transparent_20rem)]" />
            <div className="relative space-y-3">
              {["Next.js Web", "Shared SDK + Contracts", "FastAPI Backend", "Event Bus", "AI Orchestrator"].map(
                (layer, index) => (
                  <motion.div
                    className="flex items-center gap-3 rounded-[18px] border border-white/10 bg-white/[0.07] p-4 backdrop-blur-xl"
                    initial={{ opacity: 0, x: 24 }}
                    key={layer}
                    transition={{ delay: index * 0.08, duration: 0.55 }}
                    viewport={{ once: true }}
                    whileInView={{ opacity: 1, x: 0 }}
                  >
                    <Badge className="border-cyan-200/20 bg-cyan-200/10 text-cyan-100">
                      {String(index + 1).padStart(2, "0")}
                    </Badge>
                    <span className="text-sm font-semibold">{layer}</span>
                    {index < 4 ? <ArrowRight aria-hidden="true" className="ml-auto size-4 text-white/[0.38]" /> : null}
                  </motion.div>
                )
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {architectureItems.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className="rounded-[22px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] p-5 backdrop-blur-xl"
                key={item.label}
              >
                <Icon aria-hidden="true" className="size-5 text-[var(--hos-color-accent)]" />
                <h3 className="mt-5 text-base font-semibold tracking-[0] text-[var(--hos-color-text)]">
                  {item.label}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[var(--hos-color-text-muted)]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
