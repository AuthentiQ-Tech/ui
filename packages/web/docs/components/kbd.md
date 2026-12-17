---
name: Kbd
import: import { Kbd } from "@authentiq-tech/web"
summary: A keycap for a shortcut hint.
when: Show a keyboard shortcut
category: selection
status: stable
m3: custom
replaces: shortcut hints
related: Button
---

# Kbd

## When to use / when not to use

- Use Kbd beside an action to show its shortcut.
- Use Button when the key itself is the control.

## Import

`import { Kbd } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

One keycap. The label is label-small on surface-container with an outline-variant border.

## Accessibility

The element is `kbd`, so the shortcut is text. Do not put the only name of an action in the keycap.

## Do / Don't

- Do write the key the user presses, such as Shift or M.
- Don't make the keycap a button.

## Spec values used

There is no M3 keyboard component token. The cap is 24 tall, corner extra-small, border outline-variant, fill surface-container, label label-small in on-surface-variant.

## Design decisions

The keyboard icon is a separate glyph for toolbars. This component is the keycap in a hint.

## Replaces in herald-mix-lab

Shortcut hints.
