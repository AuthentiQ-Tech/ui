import type { SchemeVariant } from "./roles";

export interface ThemeDefinition {
  /** Seed color. Every role is generated from it with Material Color Utilities (2025 spec). */
  seed: string;
  variant: SchemeVariant;
}

/**
 * Product themes shipped as static CSS. Add a product here, then reference it with
 * `data-theme="<name>"`. Tenant-specific colors (e.g. per parish) use `createThemeCss` at runtime.
 */
export const themes = {
  default: { seed: "#6750a4", variant: "tonal-spot" },
  "herald-mix": { seed: "#0e7c86", variant: "tonal-spot" },
} as const satisfies Record<string, ThemeDefinition>;

export type ThemeName = keyof typeof themes;
export const themeNames = Object.keys(themes) as ThemeName[];
