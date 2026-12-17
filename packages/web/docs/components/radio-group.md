---
name: RadioGroup
import: import { RadioGroup } from "@authentiq-tech/web"
summary: One choice from a labeled set of radio buttons.
when: Exactly one option in a set
category: inputs
status: stable
m3: RadioButtonTokens.kt
replaces: setup/done-step.tsx
related: Checkbox, SegmentedButton
---

# RadioGroup

## When to use / when not to use

- Use RadioGroup when one option in a short list is selected.
- Use SegmentedButton when the choices sit in one row and stay visible.
- Use Select when the list is long.

## Import

`import { RadioGroup } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Enabled, hover, focus-visible, pressed, selected, and disabled. The selected ring is primary with a 10 dot. An unselected ring is on-surface-variant. Disabled uses on-surface at 38%.

## Accessibility

The group is a fieldset with a visually hidden legend from `aria-label`. Each option is a native radio that shares `name`, so arrow keys move the selection. A disabled option is skipped.

## Do / Don't

- Do keep the list short enough to see every option.
- Don't let a click clear the selected option. One option stays selected.

## Spec values used

`RadioButtonTokens`: icon 20, state layer 40, selected icon primary, unselected icon on-surface-variant, disabled selected and unselected icon on-surface 0.38.

## Design decisions

Items are `{ value, label, disabled? }` so the group owns the name and the keyboard behavior of native radios. The selected mark is a 10 dot inside the 20 ring.

## Replaces in herald-mix-lab

`setup/done-step.tsx`.
