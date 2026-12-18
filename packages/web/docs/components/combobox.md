---
name: Combobox
import: import { Combobox } from "@authentiq-tech/web"
summary: A text field that filters a list of options.
when: Find by typing
category: inputs
status: stable
m3: custom
replaces: proposed searchable channel roles
related: Select, TextField
---

# Combobox

## When to use / when not to use

- Use Combobox when the list is long and the operator knows part of the name.
- Use Select when the list is short enough to scan.
- Use TextField when the value is free text.

## Import

`import { Combobox } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

<!-- example: role -->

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

The input retains focus with `role="combobox"`, `aria-autocomplete="list"`, expanded state and an active option ID. Focus opens the full list. A case-insensitive substring search uses the visible label. Clearing the text restores all rows. Empty results show `emptyText` (default “No matches”). A search never writes free text to the selected value.

Arrow keys move between enabled matches. Home and End jump within the open list. Enter accepts the active match. Escape, Tab or an outside interaction discard the draft and restore the selected label. The arrow button opens or dismisses the list without adding a tab stop.

## Do / Don't

- Do use stable IDs even if a label changes.
- Don't publish engine commands for typed search fragments.

## Spec values used

Custom. `OutlinedTextFieldTokens.kt` and `FilledTextFieldTokens.kt` supply the field baseline, body-large value, body-small label and primary focus role. The list uses the `MenuTokens.kt` row baseline with AuthentiQ paper, compact sizing and shape extensions. Spacing, collision inset and opening scales come from `packages/tokens/src/menu.ts`.

## Design decisions

The options use a bounded ScrollView. Focus stays in the editable field as the active option scrolls into view.

Radix Popover positions a nonmodal list within the trigger theme. Keep the list opaque over moving meters with `solid`. The list can flip near a viewport edge. Default spatial motion turns the chevron. Default effects fade and scale the list from the resolved anchor. Fast effects close it. Reduced motion resolves immediately. The checkmark remains visible without relying on color.

## Replaces in herald-mix-lab

At `5209d94`, `ui/src/components/channels/channel-table.tsx` uses Select. The searchable example proposes Combobox for the same 13 roles in `channels/roles.ts`. Preserve their order and IDs. Kick, Drums and Overheads map to `drums_kick`, `drums_other` and `drums_overhead`. `ui/src/lib/engine-channels.ts` writes the accepted ID to `channels.${index}.role`. The demo shows the local result for channel 1.
