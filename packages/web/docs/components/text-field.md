---
name: TextField
import: import { TextField } from "@authentiq-tech/web"
summary: Outlined or filled field with a label, supporting text, and error.
when: A labeled text value
category: inputs
status: stable
m3: OutlinedTextFieldTokens.kt
replaces: ui/input.tsx, ui/label.tsx, ui/field.tsx
related: NumberField
---

# TextField

## When to use / when not to use

- Use TextField for a short text value with a visible label.
- Use NumberField when the value is a number with a unit.
- Use Select when the value is one choice from a list.

## Import

`import { TextField } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

<!-- example: error -->

<!-- example: recording -->

## Props

<!-- props -->

## Variants and states

| Surface | At rest | Focus |
| --- | --- | --- |
| outlined (default) | Transparent with an outline-variant inset stroke | Primary inset stroke |
| filled | Surface-container-high with a quiet bottom rule | Primary bottom rule |

Use 56 px by default. Use `size="compact"` or a `data-density="compact"` ancestor for 44 px. The resting label floats inside the field on focus or when populated. It returns on empty blur. Focus reveals the placeholder and prefix. The suffix stays visible. Hover strengthens the stroke. Errors replace the hint when `errorText` is supplied and keep the caret, label and stroke in the error role. A trailing slot replaces the default error icon.

Clear appears for editable populated fields. It sends an input event and restores focus. Password visibility toggles without editing. Read-only fields still allow selection. Disabled fields remove clear, disable reveal and leave the tab order. Native input selection and dragging stay intact.

## Accessibility

The visible label names the input. Existing description IDs, affixes and supporting text are combined in `aria-describedby`. Error sets `aria-invalid`. Use meaningful error text. Give custom interactive adornments accessible names and manage their disabled state. The ref points at the input. The class name styles the wrapper.

## Do / Don't

- Do keep the visible label short. Use supporting text for full instructions.
- Don't depend on a placeholder or color to explain an error.

## Spec values used

`OutlinedTextFieldTokens.kt` and `FilledTextFieldTokens.kt` supply 56 px height, body-large input, body-small caption and support, on-surface input, on-surface-variant label, primary focus and error roles. The M3 baseline uses extra-small corners, 24 px icons, a 1 px resting rule, 3 px focused outline and 2 px focused filled indicator.

## Design decisions

Soft paper uses medium corners, a lighter resting outline and a 2 px inset focus stroke so content stays fixed. Filled fields keep small bottom corners. Compact uses 20 px icons. Geometry lives in `fieldGeometry` in `packages/tokens/src/selection.ts`. Default spatial motion moves the label and resizes the shell. Default effects transition paint. Reduced motion resolves immediately. Keep blur on the surrounding paper.

## Replaces in herald-mix-lab

At `5209d94`, `ui/src/components/channels/channel-table.tsx` edits a local name on change and blurs on Enter. `ui/src/lib/engine-channels.ts` trims on commit, accepts 1–64 characters and rejects invalid names. The demo shows inline feedback and the last accepted value. Recording labels and planned hours in `components/record/record-bar.tsx` stay strings while editing and lock during recording. Keep the host responsible for store writes, alerts and locks.
