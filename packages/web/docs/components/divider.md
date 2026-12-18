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

Use `horizontal` (default) or `vertical`. The full rule spans the parent. `inset` trims the logical start. `middle` trims both ends. Horizontal start follows reading direction. Vertical start is the top in horizontal writing.

The rule has one weight and no input states. Hover, focus, press, drag, selection, disabled and error treatments belong to adjacent controls. Semantic and decorative modes look identical.

## Accessibility

Radix Separator supplies `role="separator"` and the axis is exposed with `aria-orientation`. Use `decorative` for visual grouping that is already clear from surrounding semantics. Neither mode participates in keyboard navigation.

## Do / Don't

- Use full rules between sections and insets within a list.
- Set a parent height or a class such as `h-6` for vertical rules.
- Don't use Divider as a draggable splitter, meter or progress indicator.

## Spec values used

AndroidX `DividerTokens.kt` defines outline-variant and 1 px thickness. The AuthentiQ inset in `packages/tokens/src/css.ts` is 16 px per trimmed edge, capped at 25% of length to keep short rules visible.

## Design decisions

A stable outer box preserves space when the inner line retracts. Endpoint and length changes use default spatial motion. Reduced motion snaps to the final length. Forced colors use CanvasText.

## Replaces in herald-mix-lab

Maps to `ui/src/components/ui/separator.tsx` at `5209d94`. Pass `decorative` explicitly to match that wrapper's default. The `transport/transport-card.tsx` excerpt uses a vertical 24 px rule from the small breakpoint up. Live input removes the duration, rule and Loop switch. On recorded material the callback spans frames zero through the recording length. The docs simulate this locally.
