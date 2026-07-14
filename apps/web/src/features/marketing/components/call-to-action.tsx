import { buttonVariants, cn } from "@hospitalos/ui";
import { ArrowRight, Sparkles } from "lucide-react";

export function CallToAction() {
  return (
    <section className="px-5 py-24 sm:px-8 lg:px-10" id="cta">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[34px] border border-white/10 bg-slate-950 p-8 text-white shadow-[0_30px_100px_rgba(15,23,42,0.24)] sm:p-12 lg:p-16">
        <div className="relative">
          <div className="absolute -right-24 -top-24 size-72 rounded-full bg-cyan-300/[0.16] blur-3xl" />
          <div className="absolute -bottom-28 left-1/4 size-80 rounded-full bg-blue-400/10 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.08] px-3 py-1 text-xs font-medium text-white/70">
                <Sparkles aria-hidden="true" className="size-3.5 text-cyan-200" />
                Preparing hospitals for the AI-native decade
              </div>
              <h2 className="mt-7 max-w-3xl text-balance text-4xl font-semibold leading-tight tracking-[0] sm:text-5xl lg:text-6xl">
                Build the operating system hospitals wish they already had.
              </h2>
            </div>
            <div className="space-y-6">
              <p className="text-pretty text-base leading-8 text-white/[0.68]">
                HospitalOS AI is designed for executive clarity, operational prediction, and governed automation across the modern hospital.
              </p>
              <a
                className={cn(
                  buttonVariants({ size: "lg", variant: "primary" }),
                  "w-full bg-white text-black hover:bg-white/[0.88] sm:w-auto"
                )}
                href="mailto:hello@hospitalos.ai?subject=HospitalOS%20AI%20Preview"
              >
                Request access
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
