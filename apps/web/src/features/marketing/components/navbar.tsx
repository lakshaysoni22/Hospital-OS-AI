"use client";

import { Button, cn } from "@hospitalos/ui";
import { Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";

import { navItems } from "../content";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-[20px] border border-white/20 bg-white/[0.68] px-4 py-3 shadow-[0_18px_70px_rgba(15,23,42,0.10)] backdrop-blur-2xl dark:border-white/10 dark:bg-black/[0.34]">
        <a aria-label="HospitalOS AI home" className="flex items-center gap-3" href="#top">
          <span className="flex size-9 items-center justify-center rounded-[10px] bg-[var(--hos-color-text)] text-[var(--hos-color-bg)]">
            <Sparkles aria-hidden="true" className="size-4" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-[0] text-[var(--hos-color-text)]">
              HospitalOS AI
            </span>
            <span className="mt-1 hidden text-[11px] font-medium text-[var(--hos-color-text-muted)] sm:block">
              AI operating system
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              className="rounded-full px-4 py-2 text-sm font-medium text-[var(--hos-color-text-muted)] transition hover:bg-black/5 hover:text-[var(--hos-color-text)] dark:hover:bg-white/10"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            className="text-sm font-medium text-[var(--hos-color-text-muted)] transition hover:text-[var(--hos-color-text)]"
            href="#philosophy"
          >
            Philosophy
          </a>
          <Button size="sm">Request access</Button>
        </div>

        <button
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
          className="flex size-10 items-center justify-center rounded-[10px] border border-[var(--hos-color-border)] text-[var(--hos-color-text)] lg:hidden"
          onClick={() => setIsOpen((current) => !current)}
          type="button"
        >
          {isOpen ? <X aria-hidden="true" className="size-4" /> : <Menu aria-hidden="true" className="size-4" />}
        </button>
      </nav>

      <div
        className={cn(
          "mx-auto mt-2 grid max-w-7xl overflow-hidden rounded-[18px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface-elevated)] shadow-xl backdrop-blur-2xl transition-all duration-300 lg:hidden",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="min-h-0">
          <div className="flex flex-col gap-1 p-3">
            {navItems.map((item) => (
              <a
                className="rounded-[12px] px-3 py-3 text-sm font-medium text-[var(--hos-color-text-muted)] hover:bg-black/5 hover:text-[var(--hos-color-text)] dark:hover:bg-white/10"
                href={item.href}
                key={item.href}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Button className="mt-2 w-full" size="sm">
              Request access
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
