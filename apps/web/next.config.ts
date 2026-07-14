import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dirname = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(dirname, "../.."),
  reactStrictMode: true,
  typedRoutes: true,
  transpilePackages: [
    "@hospitalos/assets",
    "@hospitalos/constants",
    "@hospitalos/contracts",
    "@hospitalos/design-system",
    "@hospitalos/env",
    "@hospitalos/event-bus",
    "@hospitalos/hooks",
    "@hospitalos/sdk",
    "@hospitalos/types",
    "@hospitalos/ui",
    "@hospitalos/utils",
    "@hospitalos/validation"
  ]
};

export default nextConfig;
