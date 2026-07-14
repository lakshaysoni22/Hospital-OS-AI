"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeTheme = mounted ? theme ?? "system" : "system";

  return (
    <div className="grid grid-cols-3 rounded-[8px] border border-[var(--hos-color-border)] bg-[var(--hos-color-surface)] p-1 shadow-sm">
      {[
        { icon: Sun, label: "Light", value: "light" },
        { icon: Moon, label: "Dark", value: "dark" },
        { icon: Monitor, label: "System", value: "system" }
      ].map((item) => {
        const Icon = item.icon;
        const active = activeTheme === item.value;

        return (
          <button
            aria-label={`Use ${item.label} theme`}
            aria-pressed={active}
            className={
              active
                ? "flex size-8 items-center justify-center rounded-[6px] bg-[var(--hos-color-text)] text-[var(--hos-color-bg)]"
                : "flex size-8 items-center justify-center rounded-[6px] text-[var(--hos-color-text-muted)] transition hover:bg-slate-100 hover:text-[var(--hos-color-text)] dark:hover:bg-slate-800"
            }
            key={item.value}
            onClick={() => {
              setTheme(item.value);
            }}
            title={item.label}
            type="button"
          >
            <Icon aria-hidden="true" className="size-4" />
          </button>
        );
      })}
    </div>
  );
}
