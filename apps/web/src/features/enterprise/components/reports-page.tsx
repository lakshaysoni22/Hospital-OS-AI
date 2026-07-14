"use client";

import { Button } from "@hospitalos/ui";
import { FileText, Send, Settings2 } from "lucide-react";

import { moduleConfigs } from "../data/mock-data";
import { DataTable, FileUploadCard, PageHeader, PdfPreview, ReportViewer, SurfaceCard } from "./ui";

export function ReportsPage() {
  const config = moduleConfigs.billing;

  return (
    <div className="space-y-6">
      <PageHeader
        actions={
          <>
            <Button variant="outline">
              <Settings2 aria-hidden="true" className="size-4" />
              Templates
            </Button>
            <Button>
              <Send aria-hidden="true" className="size-4" />
              Distribute
            </Button>
          </>
        }
        description="A report center for executive packets, compliance summaries, operational PDFs, and AI-generated briefings."
        eyebrow="Reports"
        title="Report command center"
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.75fr)_minmax(360px,0.45fr)]">
        <ReportViewer />
        <PdfPreview />
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.5fr)_minmax(0,0.5fr)]">
        <FileUploadCard />
        <SurfaceCard>
          <FileText aria-hidden="true" className="size-6 text-blue-600 dark:text-blue-300" />
          <h2 className="mt-4 font-semibold text-[var(--hos-color-text)]">Report automation</h2>
          <p className="mt-2 text-sm leading-6 text-[var(--hos-color-text-muted)]">
            Schedule operating reports by role, department, and policy scope. AI sections carry source links and review attestations.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {["Daily executive brief", "ICU capacity packet", "Revenue integrity", "Audit evidence"].map((item) => (
              <div className="rounded-[8px] border border-[var(--hos-color-border)] bg-slate-50 p-3 text-sm font-semibold dark:bg-slate-900/60" key={item}>
                {item}
              </div>
            ))}
          </div>
        </SurfaceCard>
      </div>
      <DataTable columns={config.table.columns} rows={config.table.rows} title="Recent report exports" />
    </div>
  );
}
