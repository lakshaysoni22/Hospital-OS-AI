import js from "@eslint/js";
import nextPlugin from "@next/eslint-plugin-next";
import { fileURLToPath } from "node:url";
import path from "node:path";
import tseslint from "typescript-eslint";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default [
  {
    ignores: [
      "**/.next/**",
      "**/.turbo/**",
      "**/coverage/**",
      "**/dist/**",
      "**/node_modules/**",
      "apps/web/next-env.d.ts",
      "apps/web/postcss.config.mjs"
    ]
  },
  js.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: dirname
      }
    },
    rules: {
      "@typescript-eslint/consistent-type-imports": [
        "error",
        {
          "fixStyle": "inline-type-imports",
          "prefer": "type-imports"
        }
      ],
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-misused-promises": "error",
      "@typescript-eslint/no-unnecessary-condition": "error"
    }
  },
  {
    files: ["apps/web/**/*.{ts,tsx}"],
    plugins: {
      "@next/next": nextPlugin
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs["core-web-vitals"].rules,
      "no-restricted-imports": [
        "error",
        {
          "patterns": [
            {
              "group": ["services/*", "@hospitalos/api", "@hospitalos/ai-orchestrator"],
              "message": "The web app must consume backend behavior through @hospitalos/sdk and shared contracts only."
            }
          ]
        }
      ]
    }
  },
  {
    files: ["packages/ui/**/*.{ts,tsx}", "packages/design-system/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          "patterns": [
            {
              "group": [
                "@hospitalos/sdk",
                "@hospitalos/hooks",
                "@hospitalos/contracts",
                "@hospitalos/event-bus"
              ],
              "message": "Design system and UI packages must stay presentation-only and must not depend on application, SDK, API, or event behavior."
            }
          ]
        }
      ]
    }
  }
];
