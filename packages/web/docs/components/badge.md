---
name: Badge
import: import { Badge } from "@authentiq-tech/web"
summary: Error dot or a count capped at 999+.
when: A count or a dot on an item
category: selection
status: stable
m3: BadgeTokens.kt
replaces: ui/badge.tsx
related: StatusIndicator
---

# Badge

## When to use / when not to use

- Use Badge for a count or a small unread dot on an item.
- Use StatusIndicator for a named state such as connected or clipping.

## Import

`import { Badge } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

A missing count is a 6 dot. A count, including 0, is a 16 badge in label-small. Counts above 999 render as 999+.

## Accessibility

Put the badge next to a visible name. A dot has no text, so the parent names what it marks.

## Do / Don't

- Do cap a large count so the badge stays one size.
- Don't use the error color for a status that is not a count. Use StatusIndicator.

## Spec values used

`BadgeTokens`: color error, large label on-error in label-small, shape full. Dot size 6. Large size 16.

## Design decisions

Passing `count` selects the large badge. `size="large"` without a count leaves the pill empty for a parent that fills it later.

## Replaces in herald-mix-lab

`ui/badge.tsx`.
