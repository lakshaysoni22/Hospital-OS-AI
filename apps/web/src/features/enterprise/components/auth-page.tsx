"use client";

import { Button } from "@hospitalos/ui";
import { motion } from "framer-motion";
import { ArrowRight, Fingerprint, KeyRound, LockKeyhole, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { useUiStore } from "../stores/ui-store";
import { StatusPill, SurfaceCard } from "./ui";

const signInSchema = z.object({
  email: z.string().email("Use a valid hospital email."),
  password: z.string().min(8, "Use at least 8 characters."),
  remember: z.boolean()
});

type SignInValues = z.infer<typeof signInSchema>;

export function AuthPage() {
  const router = useRouter();
  const addToast = useUiStore((state) => state.addToast);
  const [formError, setFormError] = useState<string | null>(null);
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register
  } = useForm<SignInValues>({
    defaultValues: {
      email: "asha.mehta@hospitalos.ai",
      password: "secure-demo",
      remember: true
    }
  });

  async function onSubmit(values: SignInValues) {
    setFormError(null);
    const parsed = signInSchema.safeParse(values);

    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Review your sign-in details.");
      return;
    }

    await new Promise((resolve) => window.setTimeout(resolve, 520));
    addToast({
      message: "Demo session created with governed AI access.",
      title: "Signed in",
      tone: "success"
    });
    router.push("/dashboard");
  }

  return (
    <main className="min-h-dvh bg-[linear-gradient(135deg,rgba(37,99,235,0.10),rgba(5,150,105,0.06)_42%,transparent_72%),var(--hos-color-bg)] px-4 py-8 text-[var(--hos-color-text)]">
      <div className="mx-auto grid min-h-[calc(100dvh-4rem)] w-full max-w-6xl gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <motion.section
          animate={{ opacity: 1, y: 0 }}
          className="max-w-xl"
          initial={{ opacity: 0, y: 18 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link className="inline-flex items-center gap-3" href="/dashboard">
            <span className="flex size-11 items-center justify-center rounded-[8px] bg-[var(--hos-color-text)] font-semibold text-[var(--hos-color-bg)]">
              H
            </span>
            <span>
              <span className="block font-semibold">HospitalOS AI</span>
              <span className="block text-sm text-[var(--hos-color-text-muted)]">AI Digital Hospital Twin</span>
            </span>
          </Link>

          <h1 className="mt-10 text-4xl font-semibold tracking-[0] sm:text-5xl">
            Secure command access for modern hospital operations.
          </h1>
          <p className="mt-5 text-base leading-8 text-[var(--hos-color-text-muted)]">
            Sign in to the live operating layer for command center workflows, digital twin visibility,
            AI recommendations, and governed clinical operations.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { icon: ShieldCheck, label: "HIPAA-ready audit posture", tone: "emerald" },
              { icon: Fingerprint, label: "Role-based access", tone: "blue" },
              { icon: LockKeyhole, label: "AI guardrails enforced", tone: "violet" }
            ].map((item) => {
              const Icon = item.icon;

              return (
                <SurfaceCard className="p-4" key={item.label}>
                  <Icon aria-hidden="true" className="size-5 text-blue-600 dark:text-blue-300" />
                  <p className="mt-3 text-sm font-semibold leading-5">{item.label}</p>
                  <StatusPill status="Active" tone={item.tone as "blue"} />
                </SurfaceCard>
              );
            })}
          </div>
        </motion.section>

        <motion.section
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] p-5 shadow-[0_30px_90px_rgba(15,23,42,0.16)] backdrop-blur-2xl sm:p-7"
          initial={{ opacity: 0, scale: 0.98, y: 18 }}
          transition={{ delay: 0.1, duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[var(--hos-color-text-muted)]">Enterprise sign in</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[0]">Welcome back</h2>
            </div>
            <StatusPill status="SSO Ready" tone="emerald" />
          </div>

          <form
            className="mt-7 space-y-5"
            onSubmit={(event) => {
              void handleSubmit(onSubmit)(event);
            }}
          >
            <div>
              <label className="text-sm font-medium" htmlFor="email">
                Hospital email
              </label>
              <input
                autoComplete="email"
                className="mt-2 h-11 w-full rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface)] px-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                id="email"
                {...register("email")}
              />
              {errors.email ? <p className="mt-2 text-sm text-rose-600">{errors.email.message}</p> : null}
            </div>

            <div>
              <label className="text-sm font-medium" htmlFor="password">
                Password
              </label>
              <input
                autoComplete="current-password"
                className="mt-2 h-11 w-full rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface)] px-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                id="password"
                type="password"
                {...register("password")}
              />
              {errors.password ? <p className="mt-2 text-sm text-rose-600">{errors.password.message}</p> : null}
            </div>

            <div className="flex items-center justify-between gap-4">
              <label className="flex items-center gap-2 text-sm text-[var(--hos-color-text-muted)]">
                <input className="size-4 rounded border-[var(--hos-color-border)]" type="checkbox" {...register("remember")} />
                Keep this workstation trusted
              </label>
              <button className="text-sm font-semibold text-blue-600 dark:text-blue-300" type="button">
                Recover access
              </button>
            </div>

            {formError ? (
              <div className="rounded-[8px] border border-rose-300/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-700 dark:text-rose-200">
                {formError}
              </div>
            ) : null}

            <Button className="h-12 w-full" disabled={isSubmitting} type="submit">
              <KeyRound aria-hidden="true" className="size-4" />
              Sign in to command layer
              <ArrowRight aria-hidden="true" className="size-4" />
            </Button>

            <div className="grid gap-3 sm:grid-cols-2">
              <Button className="h-11" type="button" variant="outline">
                SAML SSO
              </Button>
              <Button className="h-11" type="button" variant="outline">
                Smart card
              </Button>
            </div>
          </form>
        </motion.section>
      </div>
    </main>
  );
}
