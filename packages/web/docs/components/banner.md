---
name: Banner
import: import { Banner } from "@authentiq-tech/web"
summary: A page-level status in info, success, warning, or error.
when: A condition the page must show
category: communication
status: stable
m3: custom
replaces: ui/alert.tsx
related: EmptyState, StatusIndicator
---

# Banner

## When to use / when not to use

- Use Banner for a condition that stays on the page, such as a license or autosave warning.
- Use EmptyState when the whole panel is empty.
- Use a snackbar when the message disappears on its own. That component is a later batch.

## Import

`import { Banner } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

`info`, `success`, `warning`, and `error`. An optional action sits at the end.

## Accessibility

Role is `status`. The message is the text. Do not put the only copy of a destructive warning in a color alone. The words carry it.

## Do / Don't

- Do name the condition in the sentence.
- Don't use a banner for a field error. Use the field's error text.

## Spec values used

There is no banner token file. Info is surface-container. Success, warning, and error use their container and on-container roles. Shape is corner large. Type is body-medium.

## Design decisions

The banner does not include an icon. The tone is the container color, and the sentence says the condition.

## Replaces in herald-mix-lab

`ui/alert.tsx` and the license, shadow, and autosave alerts.
