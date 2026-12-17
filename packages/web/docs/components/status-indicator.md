---
name: StatusIndicator
import: import { StatusIndicator } from "@authentiq-tech/web"
summary: A colored lamp with a short status label.
when: A named connection or health state
category: selection
status: stable
m3: custom
replaces: connection and speech lamps
related: Badge
---

# StatusIndicator

## When to use / when not to use

- Use StatusIndicator for a named state: connected, warning, error, info, or idle.
- Use Badge for a count or an unlabeled dot.

## Import

`import { StatusIndicator } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

`neutral`, `info`, `success`, `warning`, and `error`. The lamp uses the current text color. There is no selected or disabled state.

## Accessibility

Visible text is the name. A lamp with no children requires `aria-label`. The dot is `aria-hidden`. This is not a live region. Use a snackbar when the change must be announced.

## Do / Don't

- Do keep the label to one or two words.
- Don't rely on color alone. The label says the state.

## Spec values used

There is no M3 status token file. Colors are the success, warning, error, primary, and on-surface-variant roles. The lamp is 10.

## Design decisions

The component is a static lamp. It does not use `role="status"`, so a screen reader does not announce every render.

## Replaces in herald-mix-lab

Connection and speech lamps.
