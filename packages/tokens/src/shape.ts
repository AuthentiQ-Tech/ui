/** M3 Expressive corner scale, px. `full` is rendered as 9999px. */
export const shapeScale = {
  none: 0,
  "extra-small": 4,
  small: 8,
  medium: 12,
  large: 16,
  "large-increased": 20,
  "extra-large": 28,
  "extra-large-increased": 32,
  "extra-extra-large": 48,
  full: 9999,
} as const;

export type ShapeName = keyof typeof shapeScale;
export const shapeNames = Object.keys(shapeScale) as ShapeName[];
