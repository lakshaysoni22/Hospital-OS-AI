"use client";

import { Button } from "@hospitalos/ui";
import { BrainCircuit, FileText, ShieldCheck, Sparkles } from "lucide-react";

import { aiRecommendations, timeline } from "../data/mock-data";
import { ActivityFeed, AiRecommendationPanel, PageHeader, StatusPill, SurfaceCard } from "./ui";
import { ChatInterface, VoiceAssistant } from "./specialized-widgets";

export function CopilotPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        actions={
          <>
            <Button variant="outline">
              <FileText aria-hidden="true" className="size-4" />
              Attach context
            </Button>
            <Button>
              <BrainCircuit aria-hidden="true" className="size-4" />
              Start guided plan
            </Button>
          </>
        }
        description="A governed AI interface for operations, clinical coordination, administrative work, and executive decision support."
        eyebrow="AI Copilot interface"
        title="Ask, plan, and coordinate"
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <ChatInterface />
        <div className="space-y-6">
          <VoiceAssistant />
          <SurfaceCard>
            <h2 className="font-semibold text-[var(--hos-color-text)]">Suggested prompts</h2>
            <div className="mt-4 space-y-3">
              {[
                "Find the safest way to release four ICU beds by 18:00.",
                "Summarize payer risk for today's discharges.",
                "Which staffing move reduces ER wait without hurting ICU?"
              ].map((prompt) => (
                <button
                  className="flex w-full items-center gap-3 rounded-[8px] border border-[var(--hos-color-border)] bg-slate-50 p-3 text-left text-sm font-medium transition hover:border-blue-400 hover:bg-blue-50 dark:bg-slate-900/60 dark:hover:bg-blue-950/20"
                  key={prompt}
                  type="button"
                >
                  <Sparkles aria-hidden="true" className="size-4 shrink-0 text-blue-600 dark:text-blue-300" />
                  {prompt}
                </button>
              ))}
            </div>
          </SurfaceCard>
          <SurfaceCard>
            <div className="flex items-center gap-3">
              <ShieldCheck aria-hidden="true" className="size-5 text-emerald-600 dark:text-emerald-300" />
              <div>
                <h2 className="font-semibold text-[var(--hos-color-text)]">Safety mode</h2>
                <p className="text-sm text-[var(--hos-color-text-muted)]">Clinical actions require role-aware confirmation.</p>
              </div>
              <StatusPill status="On" tone="emerald" />
            </div>
          </SurfaceCard>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.8fr)_minmax(0,0.7fr)]">
        <AiRecommendationPanel recommendations={aiRecommendations} />
        <ActivityFeed items={timeline} title="Copilot context feed" />
      </div>
    </div>
  );
}
