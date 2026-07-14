import type { ReactNode } from "react";

import { AppShell } from "../../features/enterprise/components/app-shell";

interface EnterpriseLayoutProps {
  readonly children: ReactNode;
}

export default function EnterpriseLayout({ children }: EnterpriseLayoutProps) {
  return <AppShell>{children}</AppShell>;
}
