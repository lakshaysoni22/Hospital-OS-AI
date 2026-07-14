"use client";

import { motion } from "framer-motion";

import { featureItems } from "../content";
import { SectionHeading } from "./section-heading";

export function FeatureGrid() {
  return (
    <section className="px-5 py-24 sm:px-8 lg:px-10" id="features">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          align="center"
          description="HospitalOS AI is designed as an intelligence layer above fragmented hospital systems, turning operational signals into coordinated decisions."
          eyebrow="Platform"
          title="A new command layer for modern hospitals."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featureItems.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.article
                className="group min-h-[230px] rounded-[24px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] p-6 shadow-sm backdrop-blur-xl transition hover:shadow-[0_24px_70px_rgba(15,23,42,0.12)]"
                initial={{ opacity: 0, y: 18 }}
                key={feature.label}
                transition={{ delay: index * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, margin: "-100px" }}
                whileHover={{ y: -4 }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <span className="flex size-11 items-center justify-center rounded-[14px] border border-[var(--hos-color-border)] bg-[color-mix(in_srgb,var(--hos-color-accent)_9%,transparent)] text-[var(--hos-color-accent)]">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="mt-8 text-xl font-semibold tracking-[0] text-[var(--hos-color-text)]">
                  {feature.label}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--hos-color-text-muted)]">
                  {feature.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
