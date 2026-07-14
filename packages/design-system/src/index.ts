export const colorModes = ["light", "dark"] as const;

export type ColorMode = (typeof colorModes)[number];

export const radii = {
  none: "0",
  xs: "2px",
  sm: "4px",
  md: "6px",
  lg: "8px",
  xl: "12px"
} as const;

export const typography = {
  fontSans:
    'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  letterSpacing: "0"
} as const;

export const elevation = {
  focus: "0 0 0 3px color-mix(in srgb, var(--hos-color-focus) 28%, transparent)",
  panel: "0 18px 54px color-mix(in srgb, var(--hos-color-shadow) 18%, transparent)"
} as const;

