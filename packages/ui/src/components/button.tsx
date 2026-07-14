import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";

import { cn } from "../lib/utils";

const buttonVariants = cva(
  "inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--hos-radius-control)] px-5 text-sm font-medium tracking-[0] transition duration-200 focus-visible:outline-none focus-visible:ring disabled:pointer-events-none disabled:opacity-50",
  {
    defaultVariants: {
      size: "default",
      variant: "primary"
    },
    variants: {
      size: {
        default: "h-11 px-5",
        lg: "h-12 px-6 text-base",
        sm: "h-9 px-3 text-sm"
      },
      variant: {
        ghost:
          "bg-transparent text-[var(--hos-color-text)] hover:bg-[color-mix(in_srgb,var(--hos-color-text)_8%,transparent)]",
        outline:
          "border border-[var(--hos-color-border)] bg-[color-mix(in_srgb,var(--hos-color-surface)_72%,transparent)] text-[var(--hos-color-text)] shadow-sm backdrop-blur-xl hover:border-[color-mix(in_srgb,var(--hos-color-accent)_40%,var(--hos-color-border))]",
        primary:
          "bg-[var(--hos-color-text)] text-[var(--hos-color-bg)] shadow-sm hover:bg-[color-mix(in_srgb,var(--hos-color-text)_88%,var(--hos-color-accent))]",
        secondary:
          "bg-[var(--hos-color-surface)] text-[var(--hos-color-text)] shadow-sm hover:bg-[color-mix(in_srgb,var(--hos-color-surface)_84%,var(--hos-color-accent))]"
      }
    }
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, size, variant, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ size, variant }), className)} {...props} />;
}

export { buttonVariants };

