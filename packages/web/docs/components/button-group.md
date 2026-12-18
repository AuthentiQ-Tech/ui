---
name: ButtonGroup
import: import { ButtonGroup } from "@authentiq-tech/web"
summary: Connected or spaced buttons. Connected corners follow the expressive button group.
when: Grouped actions
category: actions
status: stable
m3: ConnectedButtonGroupSmallTokens.kt
replaces: grouped transport actions
related: Button, SegmentedButton
---

# ButtonGroup

## When to use / when not to use

- Use ButtonGroup when several actions belong in one cluster, such as transport or edit.
- Use `variant="connected"` when the actions share a shape. Use `variant="standard"` when they need space between them.
- Use SegmentedButton when the control chooses a value instead of running an action.
- Use Button or IconButton as direct children. Keep their heights consistent.

## Import

`import { ButtonGroup } from "@authentiq-tech/web"`

## Examples

<!-- example: connected -->
<!-- example: standard -->

## Props

<!-- props -->

## Variants and states

| Layout | Rest | Press | Selection |
| --- | --- | --- | --- |
| connected | 2 px gaps, round ends, 8 px joins | Joins tighten to 4 px | The selected child becomes a pill |
| standard | 12 px gaps, individual shapes | Each child tightens its corners | Each child uses its own selected shape |

Set size on each child. XS, SM, MD, LG and XL measure 32, 40, 56, 96 and 136 px. The group has no separate size prop. Use a horizontally scrolling parent when the row exceeds the available width.

Hover, focus-visible and disabled appearance belong to each child. Set disabled on every child to disable the row. Pass selected only to toggle actions. Each action responds to a quarter-speed ripple. There is no drag mode.

## Accessibility

Role is `group`. Pass `aria-label` so the cluster has a name. Tab and Shift+Tab move between enabled children. Enter and Space activate the focused button. The group does not impose exclusive selection.

## Do / Don't

- Do keep one selected action visually distinct with `selected` on that Button.
- Don't use a button group as a form choice. Use SegmentedButton.

## Spec values used

`ConnectedButtonGroupSmallTokens`: height 40 (Button `sm`), between-space 2 (`gap-0.5`), outer shape full, inner corner small, pressed inner corner extra-small, selected inner corner 50 percent. `StandardButtonGroupSmallTokens`: between-space 12 (`gap-3`). The standard pressed width of 115 percent is not applied, because growing one item reflows the others and there is no scale token for it.

## Design decisions

Logical corners follow text direction. The selected radius is half the child height. Default-spatial animates gaps and corner changes. Press uses fast-effects and release returns to the current shape. Focus appears above adjacent buttons. Reduced motion shows the final layout immediately.

## Replaces in herald-mix-lab

At Mix Lab revision `5209d94`, `ui/src/components/transport/transport-card.tsx` uses separate onPlay and onPause actions with disabled={!connected}. Play changes emphasis when playing. The grouped example simulates those callbacks locally. Keep the clock, loop controls and seeking in the product. The library uses 40 px sm buttons where the lab uses 28 px.
