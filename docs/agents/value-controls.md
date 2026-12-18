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

## Programmatic value changes

A preset, scene, external prop change or reset should move the control from its current painted position to the new target. Use the shared [value motion helper](../../packages/web/src/lib/value-motion.ts) for discrete changes. Use the slow-effects spring in normalized travel space so log and fader scales stay correct. Reversing direction starts at the visible position. No overshoot, entry sweep or queued changes.

- Move dependent parts together. A cap owns both rail gaps. A dial owns its arc and needle. Both range endpoints share a clock. Canvas editors sample the same positions for their curve and focusable handles in one paint loop.
- Keep pointer tracking, fine adjustments, keyboard steps, cancellation, initial render, reduced motion and live signals immediate. A live playhead, meter or analyzer must never trail incoming samples. Keep text entry and the actual numeric or accessible reading exact. A readout may soften the change without counting through fictitious values.
- Never emit intermediate edits. A recall does not call the control's callbacks. A reset keeps the existing commit contract. A user can take over before travel settles.
- Test a large change, reversal, takeover and reduced motion. Record intermediate geometry, exact target, neighboring bounds and callback count. Include a real preset button in the docs. See [browser checks](../../apps/docs/e2e/recall.spec.ts).

## Rolling digits

Use [RollingNumber](../../packages/web/docs/foundations/value-controls.md#rolling-digits) for discrete readouts, including keyboard changes. Keep the semantic value immediate and use one bounded roll per change. Leave typing, capture and real-time signals alone. Match digits by decimal place and direction by signed value. Keep the sign upright. Use the same precision on both sides of a transition.

Check 9.9 → 10.0 → 10.1, a negative increase, a reversal and loss of a leading digit. Pause mid-roll at 320 px. Check the old ink as well as the final string. A centered count can spill beyond a shrinking badge, and 100 → 0 can paint outside a slider bubble. Reserve the largest reading or contain the drawing at its own surface. Check a stationary neighbor and test reduced motion during a roll. See [browser tests](../../apps/docs/e2e/rolling.spec.ts).

## The first step away from a limit

Use the smallest supported increment on each side of zero. Measure the gap between the focused handle and every painted segment, including the inactive segment beyond the origin. At each end of relative travel, drag past the limit and reverse. The first step back must move immediately. Absolute rail seeks still follow the pointer. Check the pointer-down target before interpreting a double press because the first seek can put the handle under a stationary pointer. See [Pan and Scrub tests](../../apps/docs/e2e/balance.spec.ts).

Hold a step key against the limit. Verify the accepted limit and commit count after another key. Cross from 9 to 10 edits and check the count's left and right edges. A fixed right edge can conceal a moving left edge. Compare the raw onLive and onCommit payloads to the expected step, especially the first increment around zero. Formatted text can hide floating-point errors.
