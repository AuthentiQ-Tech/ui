/** M3 elevation levels as box-shadows. Shadow color comes from the `shadow` color role. */
export const elevationLevels = {
  level0: "none",
  level1: "0 1px 2px 0 rgb(from var(--md-sys-color-shadow) r g b / 0.3), 0 1px 3px 1px rgb(from var(--md-sys-color-shadow) r g b / 0.15)",
  level2: "0 1px 2px 0 rgb(from var(--md-sys-color-shadow) r g b / 0.3), 0 2px 6px 2px rgb(from var(--md-sys-color-shadow) r g b / 0.15)",
  level3: "0 1px 3px 0 rgb(from var(--md-sys-color-shadow) r g b / 0.3), 0 4px 8px 3px rgb(from var(--md-sys-color-shadow) r g b / 0.15)",
  level4: "0 2px 3px 0 rgb(from var(--md-sys-color-shadow) r g b / 0.3), 0 6px 10px 4px rgb(from var(--md-sys-color-shadow) r g b / 0.15)",
  level5: "0 4px 4px 0 rgb(from var(--md-sys-color-shadow) r g b / 0.3), 0 8px 12px 6px rgb(from var(--md-sys-color-shadow) r g b / 0.15)",
} as const;

export type ElevationLevel = keyof typeof elevationLevels;
export const elevationNames = Object.keys(elevationLevels) as ElevationLevel[];
