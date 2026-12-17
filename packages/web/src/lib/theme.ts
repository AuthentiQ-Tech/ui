import type { ContrastLevel, Mode, ThemeName } from "@authentiq-tech/tokens/meta";

export interface ThemeAttributeOptions {
  /** A theme shipped in `@authentiq-tech/tokens` (seed colors per product). */
  theme: ThemeName;
  mode: Mode;
  contrast?: ContrastLevel;
  /** `expressive` (default) uses bouncy spatial springs; `standard` is calmer. */
  motion?: "expressive" | "standard";
}

export interface ThemeAttributes {
  "data-theme": ThemeName;
  "data-mode": Mode;
  "data-contrast"?: Exclude<ContrastLevel, "standard">;
  "data-motion"?: "standard";
}

/**
 * Attributes to spread on `<html>` (or any subtree root) to apply a theme.
 * `<html lang="en" {...themeAttributes({ theme: "herald-mix", mode: "dark" })}>`
 */
export function themeAttributes({ theme, mode, contrast = "standard", motion = "expressive" }: ThemeAttributeOptions): ThemeAttributes {
  const attributes: ThemeAttributes = { "data-theme": theme, "data-mode": mode };
  if (contrast !== "standard") attributes["data-contrast"] = contrast;
  if (motion === "standard") attributes["data-motion"] = "standard";
  return attributes;
}
