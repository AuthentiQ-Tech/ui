# Value controls

Read this when you build or change a fader, knob, slider, scrub field, pan control, or EQ handle.

## Rules

Use `useValueControl` from `packages/web/src/lib/value-control.ts`. Export it from `@authentiq-tech/web` and re-export it from `@authentiq-tech/web/audio`.

Every value control accepts:

- `value`, `onLive(value)` while the pointer is down, `onCommit(value)` on release or keyboard commit.
- `defaultValue`. Double-click and Alt+click reset to it.
- Shift-drag scales the delta by 0.1.
- Keyboard: Arrow keys step, PageUp and PageDown take a large step, Home and End go to min and max.
- `role="slider"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and `aria-valuetext` that includes the unit.
- Units through props: dB, Hz, ms, %, LUFS, ratio.
- Tapers: `linear`, `log` for Hz, and `fader` for dB. The fader taper places 0 dB at 75% of the travel and uses −60 dB as the floor.
- Pointer capture. No text selection while dragging.

EQ and dynamics curves are canvas. Each handle is a real focusable element so the focus ring is CSS.

Consumer instructions ship in `packages/web/docs/foundations/value-controls.md` once that page exists.

## Commands

- `pnpm --filter @authentiq-tech/web test` covers tapers and the keyboard map.

## Files

- [../decisions/0013-value-control-contract.md](../decisions/0013-value-control-contract.md)
- [realtime.md](realtime.md)
