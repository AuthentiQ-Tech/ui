---
name: Card
import: import { Card } from "@authentiq-tech/web"
summary: Filled, elevated, or outlined surface for a group of content.
when: Group related content
category: containment
status: stable
m3: FilledCardTokens.kt
replaces: ui/card.tsx
related: Divider
---

# Card

## When to use / when not to use

- Use Card to group a title and a short body on their own surface.
- Use a plain section when the content does not need a container.
- Use Dialog when the content must block the page.

## Import

`import { Card } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

`filled`, `elevated`, and `outlined`. Hover raises elevation by one level. Disabled blocks pointer events. Dragged elevation is not applied: cards in this library are not drag sources.

## Accessibility

The card is a group of content, not a button. Put actions inside it as buttons. Disabled removes pointer events.

## Do / Don't

- Do give the card a title in the content.
- Don't make the whole card a link when it contains other actions.

## Spec values used

`FilledCardTokens`: surface-container-highest, corner medium, elevation 0, hover level 1, disabled surface-variant at 0.38. `ElevatedCardTokens`: surface-container-low, level 1, hover level 2, disabled surface at 0.38. `OutlinedCardTokens`: surface, outline-variant at 1, hover outline on-surface and level 1, disabled outline at 0.12.

## Design decisions

Padding is 16 because the token files do not set it. Dragged elevation is omitted until a card is a drag source.

## Replaces in herald-mix-lab

`ui/card.tsx`.
