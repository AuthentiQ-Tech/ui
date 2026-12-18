// AuthentiQ extensions. Resolve color roles on the surface so nested themes work.
export const paper = {
  tint: 78,
  blur: 18,
  lift: 2,
  sideSheetWidth: 360,
  dialogTravel: 8,
  dialogFallbackTint: 94,
  dialogScale: 0.98,
  scrimBlur: 4,
  scrimOpacity: 32,
  commandListMaxDvh: 40,
  floating: "0 4px 10px rgb(from var(--md-sys-color-shadow) r g b / 0.06), 0 16px 40px -8px rgb(from var(--md-sys-color-shadow) r g b / 0.16)",
  contact: "0 2px 8px rgb(from var(--md-sys-color-shadow) r g b / 0.08)",
  shadow: "0 2px 6px rgb(from var(--md-sys-color-shadow) r g b / 0.04), 0 12px 36px -8px rgb(from var(--md-sys-color-shadow) r g b / 0.14)",
} as const;

export const paperCss = `
.aq-paper, .aq-app-bar, .aq-action, .aq-fab, .aq-card, .aq-chip, .aq-kbd, .aq-tip {
  --aq-paper-shadow: ${paper.shadow};
  --aq-paper-contact: ${paper.contact};
}
.aq-dialog, .aq-dialog::backdrop {
  --aq-side-sheet-width: ${paper.sideSheetWidth}px;
  --aq-dialog-travel: ${paper.dialogTravel}px;
  --aq-dialog-scale: ${paper.dialogScale};
  --aq-scrim-blur: ${paper.scrimBlur}px;
  --aq-scrim-opacity: ${paper.scrimOpacity}%;
  --aq-command-max: ${paper.commandListMaxDvh}dvh;
}
.aq-card {
  --aq-surface-lift: ${paper.lift}px;
}
.aq-fab {
  --aq-fab-lift: ${paper.lift}px;
  --aq-fab-floating: ${paper.floating};
}
.aq-paper {
  --aq-paper-tint: ${paper.tint}%;
  --aq-paper-blur: ${paper.blur}px;
  background-color: var(--md-sys-color-surface);
  color: var(--md-sys-color-on-surface);
  border: 0;
}
/* Some engines accept the filter but paint the native top layer unblurred. */
@supports not (overlay: auto) {
  .aq-paper.aq-dialog[data-edge] { --aq-paper-tint: 100%; }
  .aq-paper.aq-dialog { --aq-paper-tint: ${paper.dialogFallbackTint}%; }
}
.aq-paper[data-raised] { box-shadow: var(--aq-paper-shadow); }
@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)) {
  @media screen {
    .aq-paper:where(:not([data-solid], [data-contrast] *, [data-contrast])) {
      background-color: color-mix(in srgb, var(--md-sys-color-surface) var(--aq-paper-tint), transparent);
      -webkit-backdrop-filter: blur(var(--aq-paper-blur));
      backdrop-filter: blur(var(--aq-paper-blur));
    }
  }
}
@media (prefers-reduced-transparency: reduce), (forced-colors: active), (prefers-contrast: more) {
  .aq-paper {
    background-color: var(--md-sys-color-surface);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}
[data-contrast] .aq-paper, .aq-paper[data-contrast] {
  box-shadow: none;
}
@media (forced-colors: active), (prefers-contrast: more) {
  .aq-paper, .aq-paper[data-raised] { box-shadow: none; }
}
`;
