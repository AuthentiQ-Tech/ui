---
name: Chip
import: import { Chip } from "@authentiq-tech/web"
summary: Assist, filter, input, and suggestion chips at 32dp.
when: A compact action or filter
category: selection
status: stable
m3: AssistChipTokens.kt
replaces: role chips
related: SegmentedButton, Badge
---

# Chip

## When to use / when not to use

- Use an assist chip for a small action, such as share.
- Use a filter chip for a toggle that stays in a row of filters.
- Use an input chip for a chosen value that can be removed.
- Use a suggestion chip for a proposed value the operator can accept.
- Use SegmentedButton when the choices are exclusive and few.

## Import

`import { Chip } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

`assist`, `filter`, `input`, and `suggestion`. Filter is selected or not. Enabled, hover, focus-visible, pressed, and disabled. A selected filter shows a check. An input chip shows a close icon.

## Accessibility

The chip is a button. A filter chip sets `aria-pressed`. An input chip removes itself when activated. The check and close icons are hidden from the name.

## Do / Don't

- Do keep the label to one or two words.
- Don't use a chip as the primary action on a page. Use Button.

## Spec values used

Assist, filter, input, and suggestion tokens: height 32, corner small, label-large, icon 18. Filter selected container secondary-container and label on-secondary-container. Unselected outline outline-variant. Assist label on-surface. Suggestion label on-surface-variant. Disabled label on-surface 0.38. Disabled outline on-surface 0.12.

## Design decisions

Flat chips only. Elevated chips are the same shapes with a shadow, and this set stays flat so a row of filters does not float.

## Replaces in herald-mix-lab

Role chips.
