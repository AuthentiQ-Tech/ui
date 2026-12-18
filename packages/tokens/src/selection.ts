// SwitchTokens.kt geometry plus a smaller AuthentiQ track for dense controls.
// The hit area is independent of the visual track.
export const switchGeometry = {
  default: { width: 52, height: 32, off: 16, on: 24, pressed: 28, icon: 16 },
  sm: { width: 40, height: 24, off: 12, on: 18, pressed: 20, icon: 12 },
} as const;

// Reserve one icon and its gap so checking a filter never reflows adjacent chips.
export const chipGeometry = { icon: 18, gap: 8, height: 32, touch: 44 } as const;

// Soft paper extensions for passive indicators. Leave resting values still.
export const indicatorMotion = { haloScale: 2, hiddenScale: 0.8 } as const;

// PlainTooltipTokens.kt spacing and AuthentiQ timing, inset and key travel.
export const hint = { offset: 4, viewportInset: 12, delay: 400, travel: 2 } as const;

// Material field height and indicators, plus a compact inspector height.
export const fieldGeometry = { height: 56, compact: 44, line: 1, focus: 2, outlineMix: 30 } as const;
