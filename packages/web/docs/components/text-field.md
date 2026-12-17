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

## Props

<!-- props -->

## Variants and states

`outlined` and `filled`. Enabled, hover, focus, disabled, and error. A password type shows the visibility icon. `clearable` shows the clear icon while the field has a value.

## Accessibility

The label is the accessible name. Supporting text, or the error text, is `aria-describedby`. Error sets `aria-invalid`. The clear and visibility buttons have their own names.

## Do / Don't

- Do keep the label visible. Do not rely on placeholder text.
- Don't put the only error explanation in the outline color. Use `errorText`.

## Spec values used

`OutlinedTextFieldTokens`: corner extra-small, outline outline at 1, focus outline primary at 3 (drawn as a 2 stroke so the field does not jump), input on-surface body-large, label on-surface-variant, supporting text on-surface-variant body-small, error outline and label error, disabled outline on-surface 0.12. `FilledTextFieldTokens`: container surface-container-highest, top corner extra-small, indicator on-surface-variant at 1, focus indicator primary at 2, disabled container on-surface 0.04. Icons are 24.

## Design decisions

The focus stroke stays 2 instead of 3 so the outlined field does not change size. The caret is primary, and error keeps the caret and the stroke on error. Clear and visibility come from `@authentiq-tech/icons`.

## Replaces in herald-mix-lab

`ui/input.tsx`, `ui/label.tsx`, and `ui/field.tsx`.
