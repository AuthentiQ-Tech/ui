---
name: Badge
import: import { Badge } from "@authentiq-tech/web"
summary: A dot, capped notification count or exact text label.
when: Unread activity or a short diagnostic value
category: selection
status: stable
m3: BadgeTokens.kt
replaces: read-only badges in the top bar and recorder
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

| Form | Size | Behavior |
| --- | --- | --- |
| Dot | 6 px | Omit the count. |
| Empty large | 16 px | Set `size="large"` without content. |
| Count | 16 px tall | Any count including zero selects large. Above 999 the display reads 999+. |
| Text | 20 px tall | Pass a short string as children. Omit count and size. |

Use `error` (notification default), `primary` or `neutral` (text default). Empty neutral marks use on-surface-variant for contrast. The badge fades and scales in place with `visible`. Set `animate={false}` for telemetry. Reduced motion skips transitions and digit motion.

Numeric counts roll once when the count changes. Text badges stay exact. See [rolling digits](../foundations/value-controls.md#rolling-digits).

## Accessibility

Give an independent dot a name with `aria-label`. When the host already names it, use `aria-hidden`. Capped counts expose the exact number unless you supply a more specific name. Hidden badges reserve space and leave the accessibility tree. The host owns focus, press and disabled behavior.

## Do / Don't

- Do use exact text for operational values such as `1250 underruns`.
- Don't infer visibility from a truthy count. Zero can be meaningful.

## Spec values used

`BadgeTokens.kt` supplies error, on-error, label-small, full shape and 6 and 16 px sizes. The label-medium text form and additional tones are AuthentiQ extensions. Motion uses default spatial and effects tokens with `indicatorMotion` in `packages/tokens/src/selection.ts`.

## Design decisions

Tabular numbers keep the digits steady. Only notification counts abbreviate. The text form accepts a single string to keep actions on the host.

## Replaces in herald-mix-lab

The read-only badges in `shell/top-bar.tsx` and `record/record-bar.tsx` show exact underruns, overruns and dropouts. Use neutral at zero and error for positive totals. Keep CPU as a separate tabular percentage with one decimal place. Interactive links need their own control.
