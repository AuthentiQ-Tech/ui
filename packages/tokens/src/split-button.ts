// AndroidX SplitButton{XSmall,Small,Medium,Large,XLarge}Tokens, v41.1.19.
// Padding is logical. The trailing target includes both sides of the glyph.
export const splitButton = {
  xs: { start: 12, end: 10, glyph: 22, inset: 13, join: "extra-small", active: "small" },
  sm: { start: 16, end: 12, glyph: 22, inset: 13, join: "extra-small", active: "medium" },
  md: { start: 24, end: 24, glyph: 26, inset: 15, join: "extra-small", active: "medium" },
  lg: { start: 48, end: 48, glyph: 38, inset: 29, join: "small", active: "large-increased" },
  xl: { start: 64, end: 64, glyph: 50, inset: 43, join: "medium", active: "large-increased" },
} as const;
