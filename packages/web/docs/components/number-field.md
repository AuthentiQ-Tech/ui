---
name: NumberField
import: import { NumberField } from "@authentiq-tech/web"
summary: A text field for a number, with a unit and arrow-key steps.
when: A number with a unit
category: inputs
status: stable
m3: custom
replaces: numeric inspector fields
related: TextField
---

# NumberField

## When to use / when not to use

- Use NumberField for a numeric inspector value such as gain.
- Use TextField for names and other text.
- Use a fader or knob when the value is performed live.

## Import

`import { NumberField } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

<!-- example: inspector -->

## Props

<!-- props -->

## Variants and states

Both `outlined` (default) and `filled` inherit the 56 px default, 44 px compact size, floating label, hover, focus, error, read-only, clear and disabled behaviors from TextField. The suffix shows the unit and digits use tabular spacing. Supporting text can describe bounds.

| Interaction | Result |
| --- | --- |
| Type | Keep the exact draft, including a sign, decimal point or trailing zero. Report finite numbers and empty input through `onValueChange`. |
| Arrow Up or Down | Add or subtract the step (default 1) and apply bounds. |
| Enter or blur after an edit | Commit once. Clamp to the range, round to an explicit positive step from zero and clamp again. |
| Escape | Cancel the draft, restore the starting value and skip commit. |
| Invalid or nonfinite input on blur | Restore the starting value without committing. |
| Clear | Report null. On commit use null unless `emptyValue` supplies a numeric fallback. |

## Accessibility

The field is a native text box with decimal input mode. The label names the input. The unit and hint are part of its description. Left, right, Home and End retain native caret behavior. Enter does not end an active IME composition. Read-only and disabled fields cannot step.

## Do / Don't

- Do pass `onCommit` for a write that should wait until editing finishes. Update the controlled value on acceptance.
- Don't send raw live drafts directly to a bounded audio parameter. They may be outside its range.

## Spec values used

Custom. The shell uses `OutlinedTextFieldTokens.kt`, `FilledTextFieldTokens.kt` and AuthentiQ field geometry. The suffix uses body-large and on-surface-variant. See TextField for stroke, label and reduced motion behavior.

## Design decisions

`NumericValue` is a number or null. Separate draft text preserves partially typed decimals in controlled fields. Use a period for decimals. Incoming changes replace stale drafts. Values update immediately without tweening. This is a typed entry control. Use a slider, knob or scrub field for continuous pointer gestures.

## Replaces in herald-mix-lab

At `5209d94`, `ui/src/components/inspector/eq-panel.tsx` sends one band edit through `writeBands` on commit. `param-row.tsx` commits on blur and Enter blurs. Use `emptyValue={0}` to match the inspector's numeric conversion before clamping. `lib/eq-math.ts` rounds from zero. Escape cancellation and restoring invalid drafts are design-system extensions.

| Parameter | Bounds | Step |
| --- | --- | --- |
| Band frequency | 20–20,000 Hz | 1 Hz |
| Band gain | −12 to +12 dB | 0.1 dB |
| Band Q | 0.1–10 | 0.01 |
| Scene crossfade | 0–10,000 ms | 100 ms |

`components/scenes/scene-bar.tsx` updates `sceneCrossfadeMs` live. Use `snapOnCommit={false}` to keep in-range typed values between arrow steps. The demo starts at the 2,000 ms fallback, treats empty as zero and enforces the range on blur. The examples use local state only.
