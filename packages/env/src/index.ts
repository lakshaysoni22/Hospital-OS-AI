import { z } from "zod";

export const runtimeEnvironmentSchema = z.enum(["development", "test", "production"]);

export const sharedEnvSchema = z.object({
  NODE_ENV: runtimeEnvironmentSchema.default("development"),
  HOSPITALOS_AI_ORCHESTRATOR_URL: z.string().url(),
  HOSPITALOS_API_URL: z.string().url(),
  HOSPITALOS_WEB_URL: z.string().url()
});

export const publicWebEnvSchema = z.object({
  NEXT_PUBLIC_HOSPITALOS_AI_ORCHESTRATOR_URL: z.string().url(),
  NEXT_PUBLIC_HOSPITALOS_API_URL: z.string().url(),
  NEXT_PUBLIC_HOSPITALOS_APP_NAME: z.string().min(1)
});

export type PublicWebEnv = z.infer<typeof publicWebEnvSchema>;
export type RuntimeEnvironment = z.infer<typeof runtimeEnvironmentSchema>;
export type SharedEnv = z.infer<typeof sharedEnvSchema>;

