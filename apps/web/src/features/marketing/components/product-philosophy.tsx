"use client";

import { motion } from "framer-motion";

import { philosophyItems } from "../content";
import { SectionHeading } from "./section-heading";

export function ProductPhilosophy() {
  return (
    <section className="px-5 py-24 sm:px-8 lg:px-10" id="philosophy">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[32px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] p-6 shadow-[0_24px_80px_rgba(15,23,42,0.12)] backdrop-blur-2xl sm:p-8 lg:p-12">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <SectionHeading
            description="Every surface in HospitalOS AI is designed around four verbs that define the product: observe, predict, optimize, and automate."
            eyebrow="Product Philosophy"
            title="Not another record system. An intelligence layer."
          />

          <div className="grid gap-3 sm:grid-cols-2">
            {philosophyItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  className="rounded-[22px] border border-[var(--hos-color-border)] bg-[color-mix(in_srgb,var(--hos-color-surface)_74%,transparent)] p-5"
                  initial={{ opacity: 0, y: 16 }}
                  key={item.label}
                  transition={{ delay: index * 0.06, duration: 0.55 }}
                  viewport={{ once: true, margin: "-80px" }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  <Icon aria-hidden="true" className="size-5 text-[var(--hos-color-accent)]" />
                  <h3 className="mt-5 text-lg font-semibold tracking-[0] text-[var(--hos-color-text)]">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--hos-color-text-muted)]">
                    {item.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
