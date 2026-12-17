import {
  type DynamicScheme,
  Hct,
  MaterialDynamicColors,
  SchemeContent,
  SchemeExpressive,
  SchemeFidelity,
  SchemeMonochrome,
  SchemeNeutral,
  SchemeTonalSpot,
  SchemeVibrant,
  TonalPalette,
  argbFromHex,
  hexFromArgb,
} from "@material/material-color-utilities";
import {
  colorRoles,
  type AnyColorRole,
  type ColorRole,
  type ContrastLevel,
  type Mode,
  type SchemeVariant,
} from "./roles";

const contrastValue: Record<ContrastLevel, number> = { standard: 0, medium: 0.5, high: 1 };

export interface SchemeOptions {
  variant: SchemeVariant;
  mode: Mode;
  contrast: ContrastLevel;
}

export type ColorScheme = Record<AnyColorRole, string>;

function buildScheme(seed: Hct, { variant, mode, contrast }: SchemeOptions): DynamicScheme {
  const isDark = mode === "dark";
  const level = contrastValue[contrast];
  switch (variant) {
    case "tonal-spot":
      return new SchemeTonalSpot(seed, isDark, level, "2025");
    case "expressive":
      return new SchemeExpressive(seed, isDark, level, "2025");
    case "vibrant":
      return new SchemeVibrant(seed, isDark, level, "2025");
    case "fidelity":
      return new SchemeFidelity(seed, isDark, level, "2025");
    case "content":
      return new SchemeContent(seed, isDark, level, "2025");
    case "neutral":
      return new SchemeNeutral(seed, isDark, level, "2025");
    case "monochrome":
      return new SchemeMonochrome(seed, isDark, level, "2025");
    default: {
      const exhaustive: never = variant;
      throw new Error(`Unknown scheme variant: ${String(exhaustive)}`);
    }
  }
}

function toCamel(role: string): string {
  return role.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
}

type RoleGetter = (scheme: DynamicScheme) => number;
let roleGettersCache: Map<ColorRole, RoleGetter> | undefined;

/** Built lazily so importing this module has no side effects. */
function getRoleGetters(): Map<ColorRole, RoleGetter> {
  if (roleGettersCache) return roleGettersCache;
  const dynamicColors = new MaterialDynamicColors();
  roleGettersCache = new Map<ColorRole, RoleGetter>(
  colorRoles.map((role) => {
    const key = toCamel(role) as keyof MaterialDynamicColors;
    const factory = dynamicColors[key];
    if (typeof factory !== "function") {
      throw new Error(`material-color-utilities has no color role "${role}"`);
    }
    const color = (factory as () => { getArgb(s: DynamicScheme): number }).call(dynamicColors);
    return [role, (scheme: DynamicScheme) => color.getArgb(scheme)];
  }),
  );
  return roleGettersCache;
}

/** Source hues for status colors before harmonization. */
const customSources = { success: 0x1b873f, warning: 0xb26a00 } as const;

/** Tones per mode/contrast for custom colors: [color, on, container, onContainer]. */
const customTones: Record<Mode, Record<ContrastLevel, readonly [number, number, number, number]>> = {
  light: { standard: [40, 100, 90, 10], medium: [35, 100, 85, 5], high: [25, 100, 35, 100] },
  dark: { standard: [80, 20, 30, 90], medium: [85, 15, 35, 98], high: [92, 0, 85, 0] },
};

function harmonize(sourceArgb: number, seedArgb: number): number {
  const from = Hct.fromInt(sourceArgb);
  const to = Hct.fromInt(seedArgb);
  const diff = ((to.hue - from.hue + 540) % 360) - 180;
  const rotation = Math.min(Math.abs(diff) * 0.5, 15) * Math.sign(diff);
  return Hct.from((from.hue + rotation + 360) % 360, from.chroma, from.tone).toInt();
}

/** Generates every color role for one seed/variant/mode/contrast. Hex values, lowercase. */
export function generateScheme(seedHex: string, options: SchemeOptions): ColorScheme {
  const seedArgb = argbFromHex(seedHex);
  const scheme = buildScheme(Hct.fromInt(seedArgb), options);
  const result = {} as ColorScheme;

  const roleGetters = getRoleGetters();
  for (const role of colorRoles) {
    const getter = roleGetters.get(role);
    if (!getter) throw new Error(`Missing getter for ${role}`);
    result[role] = hexFromArgb(getter(scheme)).toLowerCase();
  }

  const [colorTone, onTone, containerTone, onContainerTone] = customTones[options.mode][options.contrast];
  for (const [name, source] of Object.entries(customSources) as Array<[keyof typeof customSources, number]>) {
    const harmonized = Hct.fromInt(harmonize(source, seedArgb));
    const palette = TonalPalette.fromHueAndChroma(harmonized.hue, Math.max(harmonized.chroma, 36));
    result[name] = hexFromArgb(palette.tone(colorTone)).toLowerCase();
    result[`on-${name}`] = hexFromArgb(palette.tone(onTone)).toLowerCase();
    result[`${name}-container`] = hexFromArgb(palette.tone(containerTone)).toLowerCase();
    result[`on-${name}-container`] = hexFromArgb(palette.tone(onContainerTone)).toLowerCase();
  }

  return result;
}
