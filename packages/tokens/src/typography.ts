/** M3 type scale. Sizes and line heights in px, tracking in px (converted to em on output). */
export interface TypeRole {
  size: number;
  lineHeight: number;
  tracking: number;
  weight: number;
  emphasizedWeight: number;
  typeface: "brand" | "plain";
}

export const typeScale = {
  "display-large": { size: 57, lineHeight: 64, tracking: -0.25, weight: 400, emphasizedWeight: 500, typeface: "brand" },
  "display-medium": { size: 45, lineHeight: 52, tracking: 0, weight: 400, emphasizedWeight: 500, typeface: "brand" },
  "display-small": { size: 36, lineHeight: 44, tracking: 0, weight: 400, emphasizedWeight: 500, typeface: "brand" },
  "headline-large": { size: 32, lineHeight: 40, tracking: 0, weight: 400, emphasizedWeight: 500, typeface: "brand" },
  "headline-medium": { size: 28, lineHeight: 36, tracking: 0, weight: 400, emphasizedWeight: 500, typeface: "brand" },
  "headline-small": { size: 24, lineHeight: 32, tracking: 0, weight: 400, emphasizedWeight: 500, typeface: "brand" },
  "title-large": { size: 22, lineHeight: 28, tracking: 0, weight: 400, emphasizedWeight: 500, typeface: "brand" },
  "title-medium": { size: 16, lineHeight: 24, tracking: 0.15, weight: 500, emphasizedWeight: 700, typeface: "plain" },
  "title-small": { size: 14, lineHeight: 20, tracking: 0.1, weight: 500, emphasizedWeight: 700, typeface: "plain" },
  "body-large": { size: 16, lineHeight: 24, tracking: 0.5, weight: 400, emphasizedWeight: 500, typeface: "plain" },
  "body-medium": { size: 14, lineHeight: 20, tracking: 0.25, weight: 400, emphasizedWeight: 500, typeface: "plain" },
  "body-small": { size: 12, lineHeight: 16, tracking: 0.4, weight: 400, emphasizedWeight: 500, typeface: "plain" },
  "label-large": { size: 14, lineHeight: 20, tracking: 0.1, weight: 500, emphasizedWeight: 700, typeface: "plain" },
  "label-medium": { size: 12, lineHeight: 16, tracking: 0.5, weight: 500, emphasizedWeight: 700, typeface: "plain" },
  "label-small": { size: 11, lineHeight: 16, tracking: 0.5, weight: 500, emphasizedWeight: 700, typeface: "plain" },
} as const satisfies Record<string, TypeRole>;

export type TypeRoleName = keyof typeof typeScale;
export const typeRoleNames = Object.keys(typeScale) as TypeRoleName[];

/** Every Tailwind `text-*` size utility the system defines, including `-emphasized` variants. */
export const typeUtilityNames: string[] = typeRoleNames.flatMap((n) => [n, `${n}-emphasized`]);

export const typefaces = {
  brand: '"Google Sans Flex", "Roboto Flex", ui-sans-serif, system-ui, sans-serif',
  plain: '"Roboto Flex", "Google Sans Text", ui-sans-serif, system-ui, sans-serif',
  mono: '"Roboto Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
} as const;
