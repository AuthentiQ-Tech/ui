import { switchGeometry, chipGeometry, indicatorMotion, hint, fieldGeometry, sliderGeometry, stepGeometry, rowGeometry } from "./selection";
import { menu } from "./menu";
import { splitButton } from "./split-button";
import { paperCss } from "./paper";
import { generateScheme, type ColorScheme } from "./color";
import { allColorRoles, contrastLevels, modes, type ContrastLevel, type Mode, type SchemeVariant } from "./roles";
import { elevationLevels, elevationNames } from "./elevation";
import { motionSchemes, motionTokens, springSettleMs, springToCssEasing, type MotionSchemeName } from "./motion";
import { shapeNames, shapeScale } from "./shape";
import { choicePressScale, disabledOpacity, stateLayers } from "./state";
import { themeNames, themes } from "./themes";
import { typeRoleNames, typeScale, typefaces } from "./typography";

const px = (n: number) => (n === 0 ? "0" : `${n / 16}rem`);
const em = (trackingPx: number, sizePx: number) =>
  trackingPx === 0 ? "0" : `${Math.round((trackingPx / sizePx) * 10000) / 10000}em`;

function block(selector: string, declarations: string[]): string {
  return `${selector} {\n${declarations.map((d) => `  ${d}`).join("\n")}\n}`;
}

export function colorDeclarations(scheme: ColorScheme): string[] {
  return allColorRoles.map((role) => `--md-sys-color-${role}: ${scheme[role]};`);
}

function modeSelector(base: string, mode: Mode, contrast: ContrastLevel): string {
  const modePart = mode === "dark" ? '[data-mode="dark"]' : "";
  const contrastPart = contrast === "standard" ? "" : `[data-contrast="${contrast}"]`;
  return `${base}${modePart}${contrastPart}`;
}

/**
 * CSS for one seed across light/dark and all contrast levels, scoped under `selector`.
 * The element matching `selector` must also carry `data-mode` / `data-contrast` when used.
 * Use at runtime for tenant branding: `<style>{createThemeCss(':root[data-tenant="x"]', "#8a4b2f")}</style>`.
 */
export function createThemeCss(selector: string, seed: string, variant: SchemeVariant = "tonal-spot"): string {
  const blocks: string[] = [];
  for (const contrast of contrastLevels) {
    for (const mode of modes) {
      const scheme = generateScheme(seed, { variant, mode, contrast });
      blocks.push(
        block(modeSelector(selector, mode, contrast), [`color-scheme: ${mode};`, ...colorDeclarations(scheme)]),
      );
    }
  }
  return blocks.join("\n\n");
}

function motionDeclarations(scheme: MotionSchemeName): string[] {
  return motionTokens.flatMap((token) => {
    const spring = motionSchemes[scheme][token];
    return [
      `--md-sys-motion-${token}-easing: ${springToCssEasing(spring)};`,
      `--md-sys-motion-${token}-duration: ${springSettleMs(spring)}ms;`,
    ];
  });
}

function staticDeclarations(): string[] {
  const decls: string[] = [
    `--md-ref-typeface-brand: ${typefaces.brand};`,
    `--md-ref-typeface-plain: ${typefaces.plain};`,
    `--md-ref-typeface-mono: ${typefaces.mono};`,
  ];
  for (const name of typeRoleNames) {
    const role = typeScale[name];
    decls.push(
      `--md-sys-typescale-${name}-font: var(--md-ref-typeface-${role.typeface});`,
      `--md-sys-typescale-${name}-size: ${px(role.size)};`,
      `--md-sys-typescale-${name}-line-height: ${px(role.lineHeight)};`,
      `--md-sys-typescale-${name}-tracking: ${em(role.tracking, role.size)};`,
      `--md-sys-typescale-${name}-weight: ${role.weight};`,
      `--md-sys-typescale-${name}-weight-emphasized: ${role.emphasizedWeight};`,
    );
  }
  for (const name of shapeNames) {
    const value = shapeScale[name];
    decls.push(`--md-sys-shape-corner-${name}: ${value === 9999 ? "9999px" : px(value)};`);
  }
  for (const name of elevationNames) {
    decls.push(`--md-sys-elevation-${name}: ${elevationLevels[name]};`);
  }
  decls.push(
    `--aq-segment-label-shift: ${px((18 + 8) / 2)};`,
    `--md-sys-state-hover-opacity: ${stateLayers.hover};`,
    `--md-sys-state-focus-opacity: ${stateLayers.focus};`,
    `--md-sys-state-pressed-opacity: ${stateLayers.pressed};`,
    `--md-sys-state-dragged-opacity: ${stateLayers.dragged};`,
    `--md-sys-state-disabled-container-opacity: ${disabledOpacity.container};`,
    `--md-sys-state-disabled-content-opacity: ${disabledOpacity.content};`,
  );
  return [...decls, ...motionDeclarations("expressive")];
}

/** dist/tokens.css: framework-agnostic CSS variables for every theme, mode and contrast. */
export function renderTokensCss(): string {
  const parts: string[] = [
    "/* @authentiq-tech/tokens — generated, do not edit. */",
    block(":root", staticDeclarations()),
    paperCss,
    block(".aq-badge, .aq-status", [
      `--aq-halo-scale: ${indicatorMotion.haloScale};`,
      `--aq-hidden-scale: ${indicatorMotion.hiddenScale};`,
    ]),
    ...Object.entries(switchGeometry).map(([size, spec]) =>
      block(`.aq-switch[data-size="${size}"]`, Object.entries(spec).map(([key, value]) => `--aq-switch-${key}: ${px(value)};`))),
    block(".aq-chip", [
      `--aq-chip-shift: ${px((chipGeometry.icon + chipGeometry.gap) / 2)};`,
      `--aq-chip-height: ${px(chipGeometry.height)};`,
      `--aq-chip-touch: ${px(chipGeometry.touch)};`,
    ]),
    block(".aq-choice, .aq-field, .aq-table, .aq-list-item", [`--aq-choice-press: ${choicePressScale};`]),
    // PrimaryNavigationTabTokens.ActiveIndicatorHeight
    block(".aq-tab-line", [`--aq-tab-indicator: ${px(3)};`]),
    block(".aq-divider", [`--aq-divider-inset: ${px(16)};`]),
    block(".aq-list-item, .aq-table", Object.entries(rowGeometry).map(([key, n]) =>
      `--aq-row-${key.replace(/[A-Z]/g, letter => "-" + letter.toLowerCase())}: ${key === "ruleMix" ? n + "%" : px(n)};`)),
    block(".aq-slider, .aq-stepper", [
      `--aq-hidden-scale: ${indicatorMotion.hiddenScale};`,
      ...Object.entries(sliderGeometry).map(([key, n]) => `--aq-slider-${key}: ${px(n)};`),
      ...Object.entries(stepGeometry).map(([key, n]) => `--aq-step-${key}: ${key === "press" ? n : px(n)};`),
    ]),
    block(".aq-field, .aq-options", [
      `--aq-field-height: ${px(fieldGeometry.height)};`,
      `--aq-field-compact: ${px(fieldGeometry.compact)};`,
      `--aq-field-outline-mix: ${fieldGeometry.outlineMix}%;`,
      `--aq-field-line: ${px(fieldGeometry.line)};`,
      `--aq-field-focus: ${px(fieldGeometry.focus)};`,
    ]),
    block(".aq-kbd", [`--aq-key-travel: ${px(hint.travel)};`]),
    block(".aq-menu, .aq-tip, .aq-options", [
      `--aq-menu-min: ${px(menu.minWidth)};`,
      `--aq-menu-max: ${px(menu.maxWidth)};`,
      `--aq-menu-enter: ${menu.enterScale};`,
      `--aq-menu-exit: ${menu.exitScale};`,
    ]),
    block('[data-motion="standard"]', motionDeclarations("standard")),
    "@media (prefers-reduced-motion: reduce) {\n" +
      block(
        ':root, [data-motion="standard"]',
        motionTokens.map((t) => `--md-sys-motion-${t}-duration: 0ms;`),
      ).replace(/^/gm, "  ") +
      "\n}",
    block(":root", colorDeclarations(generateScheme(themes.default.seed, { variant: themes.default.variant, mode: "light", contrast: "standard" }))),
  ];
  for (const name of themeNames) {
    const theme = themes[name];
    parts.push(createThemeCss(`[data-theme="${name}"]`, theme.seed, theme.variant));
  }
  return `${parts.join("\n\n")}\n`;
}

/** dist/theme.css: Tailwind v4 theme mapping and design-system utilities. */
export function renderTailwindThemeCss(): string {
  const reset = block("@theme", [
    "--color-*: initial;",
    "--text-*: initial;",
    "--radius-*: initial;",
    "--shadow-*: initial;",
    "--inset-shadow-*: initial;",
    "--drop-shadow-*: initial;",
  ]);

  const inline: string[] = [];
  for (const role of allColorRoles) inline.push(`--color-${role}: var(--md-sys-color-${role});`);
  for (const name of typeRoleNames) {
    for (const suffix of ["", "-emphasized"] as const) {
      const weightVar = suffix ? "weight-emphasized" : "weight";
      inline.push(
        `--text-${name}${suffix}: var(--md-sys-typescale-${name}-size);`,
        `--text-${name}${suffix}--line-height: var(--md-sys-typescale-${name}-line-height);`,
        `--text-${name}${suffix}--letter-spacing: var(--md-sys-typescale-${name}-tracking);`,
        `--text-${name}${suffix}--font-weight: var(--md-sys-typescale-${name}-${weightVar});`,
      );
    }
  }
  inline.push(
    "--font-sans: var(--md-ref-typeface-plain);",
    "--font-mono: var(--md-ref-typeface-mono);",
    "--font-brand: var(--md-ref-typeface-brand);",
    "--font-plain: var(--md-ref-typeface-plain);",
  );
  for (const name of shapeNames) inline.push(`--radius-${name}: var(--md-sys-shape-corner-${name});`);
  for (const name of elevationNames) inline.push(`--shadow-${name}: var(--md-sys-elevation-${name});`);

  const utilities: string[] = [
    `@custom-variant dark (&:where([data-mode="dark"], [data-mode="dark"] *));`,
    `@custom-variant compact (&:where([data-density="compact"], [data-density="compact"] *));`,
    `@utility state-layer {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background-color: currentColor;
    opacity: 0;
    pointer-events: none;
    transition: opacity var(--md-sys-motion-fast-effects-duration) var(--md-sys-motion-fast-effects-easing);
  }
  &:hover::before { opacity: var(--md-sys-state-hover-opacity); }
  &:focus-visible::before { opacity: var(--md-sys-state-focus-opacity); }
  &:active:not([data-ripple])::before { opacity: var(--md-sys-state-pressed-opacity); }
  &[data-ripple]:active::before { opacity: var(--md-sys-state-hover-opacity); }
  &[data-dragging]::before { opacity: var(--md-sys-state-dragged-opacity); }
  &:is(:disabled, [aria-disabled="true"], [data-disabled])::before { opacity: 0; }
}`,
    `@utility focus-ring {
  &:focus-visible {
    outline: 3px solid var(--md-sys-color-secondary);
    outline-offset: 2px;
  }
}`,
    ...Object.entries(splitButton).map(([size, spec]) => `@utility aq-split-${size} {
  --aq-split-start: ${px(spec.start)};
  --aq-split-end: ${px(spec.end)};
  --aq-split-width: ${px(spec.glyph + 2 * spec.inset)};
  --aq-split-glyph: ${px(spec.glyph)};
  --aq-split-join: var(--md-sys-shape-corner-${spec.join});
  --aq-split-active: var(--md-sys-shape-corner-${spec.active});
}`),
    ...Object.entries({ xs: 32, sm: 40, md: 56, lg: 96, xl: 136 }).map(([size, height]) =>
      `@utility aq-action-${size} {
  --aq-action-radius: ${px(height / 2)};
  --aq-action-pressed: var(--md-sys-shape-corner-${height <= 40 ? "small" : height === 56 ? "medium" : "large"});
}`),
    ...motionTokens.map(
      (t) => `@utility motion-${t} {
  transition-timing-function: var(--md-sys-motion-${t}-easing);
  transition-duration: var(--md-sys-motion-${t}-duration);
}`,
    ),
  ];

  return `/* @authentiq-tech/tokens — generated, do not edit. Import after "tailwindcss". */\n\n${reset}\n\n${block(
    "@theme inline",
    inline,
  )}\n\n${utilities.join("\n\n")}\n`;
}
