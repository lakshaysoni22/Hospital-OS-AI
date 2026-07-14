import { PRODUCT } from "@hospitalos/constants";
import { Sparkles } from "lucide-react";

import { navItems } from "../content";

export function SiteFooter() {
  return (
    <footer className="px-5 pb-8 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 border-t border-[var(--hos-color-border)] pt-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-[10px] bg-[var(--hos-color-text)] text-[var(--hos-color-bg)]">
            <Sparkles aria-hidden="true" className="size-4" />
          </span>
          <div>
            <p className="text-sm font-semibold tracking-[0] text-[var(--hos-color-text)]">
              {PRODUCT.name}
            </p>
            <p className="mt-1 text-xs text-[var(--hos-color-text-muted)]">{PRODUCT.tagline}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-3">
          {navItems.map((item) => (
            <a
              className="text-sm font-medium text-[var(--hos-color-text-muted)] transition hover:text-[var(--hos-color-text)]"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

