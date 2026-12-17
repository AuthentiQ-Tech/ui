---
name: Divider
import: import { Divider } from "@authentiq-tech/web"
summary: A 1px horizontal or vertical rule.
when: Separate two regions
category: containment
status: stable
m3: DividerTokens.kt
replaces: ui/separator.tsx
related: Card
---

# Divider

## When to use / when not to use

- Use Divider between regions that are not already separated by space or a card.
- Use a heading when the split needs a name.

## Import

`import { Divider } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Horizontal and vertical. The rule is outline-variant at 1. There is no disabled state.

## Accessibility

The element is `role="separator"` with `aria-orientation`. It is not focusable.

## Do / Don't

- Do use one weight. The token is 1.
- Don't use a divider as a progress bar.

## Spec values used

`DividerTokens`: color outline-variant, thickness 1.

## Design decisions

A vertical divider fills the height of its parent. Give that parent a height.

## Replaces in herald-mix-lab

`ui/separator.tsx`.
