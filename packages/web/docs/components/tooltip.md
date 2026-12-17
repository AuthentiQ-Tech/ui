---
name: Tooltip
import: import { Tooltip } from "@authentiq-tech/web"
summary: A plain hint or a rich tip with a title on a control.
when: A short hint on a control
category: selection
status: stable
m3: PlainTooltipTokens.kt
replaces: icon hints
related: Kbd
---

# Tooltip

## When to use / when not to use

- Use Tooltip for a short name or explanation of a control.
- Use a visible label when the text is required to use the control.
- Use Kbd inside the tip when the hint includes a shortcut.

## Import

`import { Tooltip } from "@authentiq-tech/web"`

## Examples

<!-- example: plain -->

<!-- example: rich -->

## Props

<!-- props -->

## Variants and states

`plain` and `rich`. The tip opens on hover and on keyboard focus, after a short delay, and closes on blur. Rich tips can include a title and an action.

## Accessibility

The trigger must be one element that accepts a ref and can be focused. The tip is `role="tooltip"`. Do not put the only name of an icon button in the tip. Give the button an `aria-label`.

## Do / Don't

- Do keep a plain tip to a few words.
- Don't use a tooltip for an error. Use the field's error text.

## Spec values used

`PlainTooltipTokens`: inverse-surface, inverse-on-surface, corner extra-small, body-small, padding 8 by 4, gap 4, min height 24, min width 40, max width 320. `RichTooltipTokens`: surface-container, corner medium, elevation level 2, title title-small, supporting text body-medium, action label-large in primary.

## Design decisions

Behavior comes from Radix Tooltip. The rich padding is 16 because the token file does not list padding. The tip has no arrow.

## Replaces in herald-mix-lab

Icon hints.
