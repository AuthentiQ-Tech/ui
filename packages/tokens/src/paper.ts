// AuthentiQ extensions. Resolve color roles on the surface so nested themes work.
export const paper = {
  tint: 78,
  blur: 18,
  lift: 2,
  floating: "0 4px 10px rgb(from var(--md-sys-color-shadow) r g b / 0.06), 0 16px 40px -8px rgb(from var(--md-sys-color-shadow) r g b / 0.16)",
  contact: "0 2px 8px rgb(from var(--md-sys-color-shadow) r g b / 0.08)",
  shadow: "0 2px 6px rgb(from var(--md-sys-color-shadow) r g b / 0.04), 0 12px 36px -8px rgb(from var(--md-sys-color-shadow) r g b / 0.14)",
} as const;

export const paperCss = `
.aq-step, .aq-slider {
  --aq-feedback: var(--md-sys-motion-fast-spatial-duration) var(--md-sys-motion-fast-spatial-easing);
}
.aq-disc, .aq-link, .aq-handle, .aq-value {
  transition: background-color var(--md-sys-motion-fast-effects-duration) var(--md-sys-motion-fast-effects-easing),
    color var(--md-sys-motion-fast-effects-duration) var(--md-sys-motion-fast-effects-easing),
    opacity var(--md-sys-motion-fast-effects-duration) var(--md-sys-motion-fast-effects-easing),
    scale var(--aq-feedback, 0ms);
}
.aq-link { clip-path: inset(0 1.25rem); }
.aq-step:enabled:hover .aq-disc { scale: 1.08; }
.aq-step:enabled:active .aq-disc { scale: .9; }
.aq-slider:not([data-disabled]):hover .aq-handle[data-active] {
  box-shadow: 0 0 0 0.5rem color-mix(in srgb, var(--md-sys-color-primary) calc(100% * var(--md-sys-state-hover-opacity)), transparent);
}
.aq-slider:is([data-dragging], :focus-visible, :has(:focus-visible)) .aq-handle[data-active] {
  scale: .5 1;
}
.aq-slider[aria-orientation="vertical"]:is([data-dragging], :focus-visible, :has(:focus-visible)) .aq-handle[data-active],
.aq-slider:has([aria-orientation="vertical"]):is([data-dragging], :has(:focus-visible)) .aq-handle[data-active] {
  scale: 1 .5;
}
.aq-value { opacity: 0; scale: .9; }
.aq-slider:is([data-dragging], :focus-visible, :has(:focus-visible)) .aq-value { opacity: 1; scale: 1; }

.aq-paper, .aq-action, .aq-fab, .aq-card, .aq-chip, .aq-kbd, .aq-tip {
  --aq-paper-shadow: ${paper.shadow};
  --aq-paper-contact: ${paper.contact};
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
