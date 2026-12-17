/** Pure name lists and types. No runtime dependencies, safe for client bundles. */

/** M3 color roles (2025 spec), kebab-case as used in CSS and Tailwind. */
export const colorRoles = [
  "primary",
  "on-primary",
  "primary-container",
  "on-primary-container",
  "inverse-primary",
  "primary-fixed",
  "primary-fixed-dim",
  "on-primary-fixed",
  "on-primary-fixed-variant",
  "secondary",
  "on-secondary",
  "secondary-container",
  "on-secondary-container",
  "secondary-fixed",
  "secondary-fixed-dim",
  "on-secondary-fixed",
  "on-secondary-fixed-variant",
  "tertiary",
  "on-tertiary",
  "tertiary-container",
  "on-tertiary-container",
  "tertiary-fixed",
  "tertiary-fixed-dim",
  "on-tertiary-fixed",
  "on-tertiary-fixed-variant",
  "error",
  "on-error",
  "error-container",
  "on-error-container",
  "background",
  "on-background",
  "surface",
  "surface-dim",
  "surface-bright",
  "surface-container-lowest",
  "surface-container-low",
  "surface-container",
  "surface-container-high",
  "surface-container-highest",
  "on-surface",
  "surface-variant",
  "on-surface-variant",
  "inverse-surface",
  "inverse-on-surface",
  "outline",
  "outline-variant",
  "shadow",
  "scrim",
  "surface-tint",
] as const;
export type ColorRole = (typeof colorRoles)[number];

/**
 * Status colors M3 does not define. Generated as harmonized custom colors
 * (hue pulled toward the seed) so they belong to each theme.
 */
export const customColorRoles = [
  "success",
  "on-success",
  "success-container",
  "on-success-container",
  "warning",
  "on-warning",
  "warning-container",
  "on-warning-container",
] as const;
export type CustomColorRole = (typeof customColorRoles)[number];

export const allColorRoles = [...colorRoles, ...customColorRoles] as const;
export type AnyColorRole = ColorRole | CustomColorRole;

export const schemeVariants = [
  "tonal-spot",
  "expressive",
  "vibrant",
  "fidelity",
  "content",
  "neutral",
  "monochrome",
] as const;
export type SchemeVariant = (typeof schemeVariants)[number];

export const modes = ["light", "dark"] as const;
export type Mode = (typeof modes)[number];

export const contrastLevels = ["standard", "medium", "high"] as const;
export type ContrastLevel = (typeof contrastLevels)[number];
