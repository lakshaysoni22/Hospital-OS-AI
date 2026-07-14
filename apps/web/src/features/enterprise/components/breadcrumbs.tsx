"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { getNavigationItem } from "../data/navigation";

export function Breadcrumbs() {
  const pathname = usePathname();
  const current = getNavigationItem(pathname);

  return (
    <nav aria-label="Breadcrumb" className="hidden items-center gap-2 text-sm lg:flex">
      <Link className="text-[var(--hos-color-text-muted)] transition hover:text-[var(--hos-color-text)]" href="/dashboard">
        HospitalOS AI
      </Link>
      <span aria-hidden="true" className="text-[var(--hos-color-text-muted)]">
        /
      </span>
      <span className="font-medium text-[var(--hos-color-text)]">{current.label}</span>
    </nav>
  );
}
