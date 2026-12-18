---
name: Select
import: import { Select } from "@authentiq-tech/web"
summary: Choose one item from an anchored list.
when: Pick from a list
category: inputs
status: stable
m3: custom
replaces: ui/select.tsx
related: Combobox, RadioGroup
---

# Select

## When to use / when not to use

- Use Select when one option is chosen from a list that does not fit in a row.
- Use RadioGroup when every option should stay visible.
- Use Combobox when the operator types to filter.

## Import

`import { Select } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

<!-- example: monitor -->

## Props

<!-- props -->

## Variants and states

Use `outlined` (default) or `filled` with the same floating label and focus stroke as TextField.

| Size | Field | Minimum row |
| --- | --- | --- |
| default | 56 px | 48 px |
| compact | 44 px | 40 px |

A compact ancestor also selects compact sizing. Hover strengthens the resting stroke. Opening rotates the chevron and keeps the focus stroke visible. Pressing a row tightens its corners. A checkmark and secondary-container identify the saved option. Keyboard navigation highlights a candidate separately. Long options wrap. Unavailable rows remain visible and cannot be chosen.

Each item has a unique string `value`, a visible `label` and optional `disabled`. Supply the selected value and update it in `onValueChange`. An unmatched value leaves the field empty. Read-only fields remain focusable. Disabled fields leave the tab order. Use `errorText` to explain an error and `supportingText` for ordinary guidance.

## Accessibility

The trigger is a button with `aria-haspopup="listbox"`. Enter, Space or click opens the list. The listbox receives focus and uses `aria-activedescendant`. Arrows wrap past disabled items. Home and End reach the first and last enabled options. Type the beginning of a label to jump to it. Enter or Space confirms. Escape cancels and returns focus. Tab leaves the field. An empty list shows `emptyText` (default “No options”).

Closed-field arrows, Home, End and prefix search change the selection immediately. Open the list first to explore without committing.

## Do / Don't

- Do keep the label distinct from the selected value.
- Don't use Select for free text or a list of commands.

## Spec values used

Custom. `OutlinedTextFieldTokens.kt` and `FilledTextFieldTokens.kt` supply the field baseline, body-large value, body-small label and primary focus role. The list uses the `MenuTokens.kt` row baseline with AuthentiQ paper, compact sizing and shape extensions. Spacing, collision inset and opening scales come from `packages/tokens/src/menu.ts`.

## Design decisions

The options use a bounded ScrollView. The listbox keeps keyboard focus, reveals its active option and restores the trigger on dismissal.

Radix Popover positions a nonmodal list within the trigger theme. Keep the list opaque over moving meters with `solid`. The list can flip near a viewport edge. Default spatial motion turns the chevron. Default effects fade and scale the list from the resolved anchor. Fast effects close it. Reduced motion resolves immediately. The checkmark remains visible without relying on color.

## Replaces in herald-mix-lab

At `5209d94`, `ui/src/components/monitor/monitor-card.tsx` shows the group selector only for the group target. It falls back to speech. In order the values are speech, music, playback and ambience. The host calls `onTarget("group", group)`. `ui/src/lib/engine.ts` builds a monitor message with target and group. The demo shows that message locally. `channels/channel-table.tsx` also uses Select for role assignment.
