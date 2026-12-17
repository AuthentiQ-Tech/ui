import { elevationNames, motionTokens, shapeNames, allColorRoles, typeUtilityNames } from "@authentiq-tech/tokens/meta";
import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge must know our token names: `text-label-large` is a font size while
 * `text-on-surface` is a color. Without this config it would drop one of them.
 */
const twMerge = extendTailwindMerge<"motion">({
  extend: {
    theme: {
      color: [...allColorRoles],
      text: [...typeUtilityNames],
      radius: [...shapeNames],
      shadow: [...elevationNames],
    },
    classGroups: {
      motion: [{ motion: [...motionTokens] }],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
