"use client";

import { Button } from "@hospitalos/ui";
import { Save, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { useUiStore } from "../stores/ui-store";
import { PageHeader, StatusPill, SurfaceCard } from "./ui";

const settingsSchema = z.object({
  approvals: z.boolean(),
  escalationWindow: z.coerce.number().min(5).max(120),
  tenantName: z.string().min(2),
  timezone: z.string().min(2)
});

type SettingsValues = z.infer<typeof settingsSchema>;

export function SettingsPage() {
  const addToast = useUiStore((state) => state.addToast);
  const [formError, setFormError] = useState<string | null>(null);
  const { handleSubmit, register } = useForm<SettingsValues>({
    defaultValues: {
      approvals: true,
      escalationWindow: 15,
      tenantName: "Aster Metropolitan Hospital",
      timezone: "Asia/Calcutta"
    }
  });

  function onSubmit(values: SettingsValues) {
    const parsed = settingsSchema.safeParse(values);

    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Review settings.");
      return;
    }

    setFormError(null);
    addToast({
      message: "Settings saved to the local demo state.",
      title: "Settings updated",
      tone: "success"
    });
  }

  return (
    <div className="space-y-6">
      <PageHeader
        actions={
          <Button form="settings-form" type="submit">
            <Save aria-hidden="true" className="size-4" />
            Save settings
          </Button>
        }
        description="Configure tenant behavior, AI guardrails, command center preferences, and accessibility defaults."
        eyebrow="Settings"
        title="Platform settings"
      />

      <form
        className="grid gap-6 xl:grid-cols-[minmax(0,0.72fr)_minmax(360px,0.38fr)]"
        id="settings-form"
        onSubmit={(event) => {
          void handleSubmit(onSubmit)(event);
        }}
      >
        <SurfaceCard>
          <div className="flex items-center gap-3">
            <SlidersHorizontal aria-hidden="true" className="size-5 text-blue-600 dark:text-blue-300" />
            <h2 className="font-semibold text-[var(--hos-color-text)]">Workspace configuration</h2>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Field label="Tenant name">
              <input className="field-input" {...register("tenantName")} />
            </Field>
            <Field label="Timezone">
              <input className="field-input" {...register("timezone")} />
            </Field>
            <Field label="Escalation window minutes">
              <input className="field-input" min={5} max={120} type="number" {...register("escalationWindow")} />
            </Field>
            <label className="flex items-center gap-3 rounded-[8px] border border-[var(--hos-color-border)] p-4 text-sm font-medium">
              <input className="size-4" type="checkbox" {...register("approvals")} />
              Require human approval for clinical agent actions
            </label>
          </div>
          {formError ? <p className="mt-4 text-sm text-rose-600">{formError}</p> : null}
        </SurfaceCard>

        <SurfaceCard>
          <div className="flex items-start gap-3">
            <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 text-emerald-600 dark:text-emerald-300" />
            <div>
              <h2 className="font-semibold text-[var(--hos-color-text)]">Governance posture</h2>
              <p className="mt-2 text-sm leading-6 text-[var(--hos-color-text-muted)]">
                All AI recommendations include policy source, model confidence, user role, and final decision trail.
              </p>
            </div>
          </div>
          <div className="mt-5 space-y-3">
            {["Clinical guardrails", "Revenue audit trail", "PHI access tracing", "Model drift review"].map((item) => (
              <div className="flex items-center justify-between rounded-[8px] border border-[var(--hos-color-border)] bg-slate-50 p-3 dark:bg-slate-900/60" key={item}>
                <span className="text-sm font-medium">{item}</span>
                <StatusPill status="Enabled" tone="emerald" />
              </div>
            ))}
          </div>
        </SurfaceCard>
      </form>
    </div>
  );
}

function Field({ children, label }: { readonly children: React.ReactNode; readonly label: string }) {
  return (
    <label className="block text-sm font-medium text-[var(--hos-color-text)]">
      {label}
      <span className="mt-2 block">{children}</span>
    </label>
  );
}
