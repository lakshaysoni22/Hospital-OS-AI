import type { Metadata } from "next";
import type { ReactNode } from "react";

import { AppProviders } from "../features/enterprise/components/app-providers";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "HospitalOS AI | The AI Operating System for Modern Hospitals",
  description:
    "HospitalOS AI unifies hospital operations with a live Digital Twin, AI Copilot, multi-agent intelligence, and predictive command workflows."
};

interface RootLayoutProps {
  readonly children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
