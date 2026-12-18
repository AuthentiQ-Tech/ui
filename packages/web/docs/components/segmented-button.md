---
name: SegmentedButton
import: import { SegmentedButton } from "@authentiq-tech/web"
summary: Single or multiple choice in one outlined row. Arrow keys move a single selection.
when: Choose in a row
category: actions
status: stable
m3: OutlinedSegmentedButtonTokens.kt
replaces: ui/src/components/ui/toggle-group.tsx
related: ButtonGroup, Button
---

# SegmentedButton

## When to use / when not to use

- Use `selection="single"` for one choice, such as monitor scope.
- Use `selection="multiple"` when each segment toggles, such as meter options.
- Use ButtonGroup when the items run actions instead of holding a value.
- Use RadioGroup when the choices are a vertical list.

## Import

`import { SegmentedButton } from "@authentiq-tech/web"`

## Examples

<!-- example: single -->
<!-- example: multiple -->

## Props

<!-- props -->

## Variants and states

One 40 px outlined row supports two selection modes and optional leading icons. The selected checkmark replaces the leading icon. With labels alone, the label shifts to make room for the check. All equal-width columns keep their footprint during selection.

- Single selection moves one secondary-container fill between columns using default-spatial. Increased contrast applies the new fill immediately.
- Multiple selection fades each fill independently with default-effects. The check scales in as the icon fades out.
- Hover, focus and press use the shared state layer. Press plays the quarter-speed ripple. Disabled items keep their checked state and skip interaction. Disable the row with disabled or individual entries with item.disabled.
- Reduced motion updates immediately. There is no dragging. Keep the row on one line and allow scrolling when space is limited.

## Accessibility

Single selection is a `radiogroup` of `radio` buttons. Arrow keys move the selection and skip disabled segments. Multiple selection is a `group` of toggle buttons with `aria-pressed`. Arrow keys move focus without changing the pressed state. Space and Enter toggle the focused segment. Home and End reach the first and last enabled items. Horizontal arrows follow reading direction. Each item needs a unique value and a visible label.

## Do / Don't

- Do keep the labels short enough to sit on one line.
- Don't clear the last single selection. Clicking the selected segment leaves it selected.

## Spec values used

`OutlinedSegmentedButtonTokens`: container height 40, shape full, outline 1 in `outline`, selected container `secondary-container`, selected and unselected labels `label-large` in `on-secondary-container` and `on-surface`. Disabled label opacity is 38 percent. Disabled outline opacity is 12 percent. Icons are 18 px with an 8 px gap. The paper adaptation uses outline-variant for the outer edge and shortened dividers.

## Design decisions

`selection` is a discriminated union so a single value and a list cannot be mixed. The check and optional icon share one slot. The label shifts by half the combined icon and gap width. The group accepts a ref and native div attributes.

## Replaces in herald-mix-lab

At revision `5209d94`, `ui/src/components/monitor/monitor-card.tsx` uses a single horizontal ToggleGroup. Preserve the six target values in order. Default to stream. Ignore repeat selection.

- stream, radio, raw and foh call onTarget(value).
- group calls onTarget("group", monitor.group ?? "speech"). Offer speech, music, playback and ambience.
- channel calls onTarget("channel", undefined, monitor.index ?? channels[0]?.index ?? 1). Send a numeric index.

The docs simulate those choices with sample channels. This row uses 40 px segments in place of the lab’s 28 px toggles. It does not replace the vertical option in the generic lab ToggleGroup.
