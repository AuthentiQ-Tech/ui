import { Hct, argbFromHex } from "@material/material-color-utilities";
import { describe, expect, it } from "vitest";
import { generateScheme } from "../src/color";
import { allColorRoles, contrastLevels, modes } from "../src/roles";
import { renderTailwindThemeCss, renderTokensCss } from "../src/css";
import { motionSchemes, springPosition, springSettleMs, springToCssEasing } from "../src/motion";
import { themeNames, themes } from "../src/themes";

function luminance(hex: string): number {
  const tone = Hct.fromInt(argbFromHex(hex)).tone;
  return tone;
}

function contrastRatio(a: string, b: string): number {
  const toLinear = (hex: string) => {
    const n = Number.parseInt(hex.slice(1), 16);
    const channel = (c: number) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
  };
  const [l1, l2] = [toLinear(a), toLinear(b)].sort((x, y) => y - x) as [number, number];
  return (l1 + 0.05) / (l2 + 0.05);
}

describe("color", () => {
  it("generates every role as hex for all themes, modes and contrasts", () => {
    for (const name of themeNames) {
      for (const mode of modes) {
        for (const contrast of contrastLevels) {
          const scheme = generateScheme(themes[name].seed, { variant: themes[name].variant, mode, contrast });
          for (const role of allColorRoles) expect(scheme[role]).toMatch(/^#[0-9a-f]{6}$/);
        }
      }
    }
  });

  it("dark surfaces are darker than light surfaces", () => {
    const light = generateScheme("#0e7c86", { variant: "tonal-spot", mode: "light", contrast: "standard" });
    const dark = generateScheme("#0e7c86", { variant: "tonal-spot", mode: "dark", contrast: "standard" });
    expect(luminance(dark.surface)).toBeLessThan(luminance(light.surface));
  });

  it("text pairs meet WCAG AA at standard contrast and AAA-ish at high", () => {
    const pairs = [
      ["primary", "on-primary"],
      ["surface", "on-surface"],
      ["primary-container", "on-primary-container"],
      ["success-container", "on-success-container"],
      ["warning-container", "on-warning-container"],
    ] as const;
    for (const mode of modes) {
      const standard = generateScheme("#0e7c86", { variant: "tonal-spot", mode, contrast: "standard" });
      const high = generateScheme("#0e7c86", { variant: "tonal-spot", mode, contrast: "high" });
      for (const [bg, fg] of pairs) {
        expect(contrastRatio(standard[bg], standard[fg])).toBeGreaterThanOrEqual(4.5);
        expect(contrastRatio(high[bg], high[fg])).toBeGreaterThanOrEqual(7);
      }
    }
  });
});

describe("motion", () => {
  it("springs start at 0 and settle at 1", () => {
    for (const spring of Object.values(motionSchemes.expressive)) {
      expect(springPosition(spring, 0)).toBeCloseTo(0, 6);
      const settle = springSettleMs(spring) / 1000;
      expect(Math.abs(1 - springPosition(spring, settle + 0.05))).toBeLessThan(0.001);
    }
  });

  it("expressive fast spatial overshoots, effects do not", () => {
    const easing = springToCssEasing(motionSchemes.expressive["fast-spatial"]);
    const values = easing.slice(7, -1).split(", ").map(Number);
    expect(Math.max(...values)).toBeGreaterThan(1);
    const effects = springToCssEasing(motionSchemes.expressive["fast-effects"]).slice(7, -1).split(", ").map(Number);
    expect(Math.max(...effects)).toBeLessThanOrEqual(1);
  });
});

describe("css", () => {
  it("emits selectors for each theme, mode and contrast", () => {
    const css = renderTokensCss();
    expect(css).toContain('[data-theme="herald-mix"][data-mode="dark"] {');
    expect(css).toContain('[data-theme="herald-mix"][data-mode="dark"][data-contrast="high"] {');
    expect(css).toContain("--md-sys-motion-fast-spatial-easing: linear(");
  });

  it("tailwind theme resets the default palette and maps roles", () => {
    const css = renderTailwindThemeCss();
    expect(css).toContain("--color-*: initial;");
    expect(css).toContain("--color-on-primary: var(--md-sys-color-on-primary);");
    expect(css).toContain("--text-label-large--font-weight: var(--md-sys-typescale-label-large-weight);");
    expect(css).toContain("@utility state-layer");
    expect(css).toContain('@custom-variant compact (&:where([data-density="compact"], [data-density="compact"] *));');
  });
});
