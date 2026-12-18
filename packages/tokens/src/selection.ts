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

// SliderTokens.kt and the clear space around the handle on translucent paper.
export const sliderGeometry = { track: 16, handle: 4, pressed: 2, length: 44, stop: 4, gap: 4, join: 3 } as const;
// AuthentiQ setup sequence. The disc shares the choice target's centre.
export const stepGeometry = { disc: 32, target: 44, inset: 30, link: 2, press: 0.92 } as const;

// ListTokens.kt minima and AuthentiQ compact density and table geometry.
export const rowGeometry = {
  single: 56, double: 72, compactSingle: 44, compactDouble: 60,
  header: 52, cell: 48, compactCell: 40, sort: 40, ruleMix: 48,
} as const;
