"use client";

import type { PageBlueprintKey } from "../data/page-blueprints";
import { pageBlueprints } from "../data/page-blueprints";
import { CompleteEnterprisePage } from "./complete-enterprise-page";

export function BlueprintRoute({ page }: { readonly page: PageBlueprintKey }) {
  return <CompleteEnterprisePage blueprint={pageBlueprints[page]} />;
}
