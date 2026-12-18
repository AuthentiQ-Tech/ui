---
name: Switch
import: import { Switch } from "@authentiq-tech/web"
summary: Switch that applies a setting as soon as it moves.
when: An instant setting
category: inputs
status: stable
m3: SwitchTokens.kt
replaces: ui/switch.tsx
related: Checkbox
---

# Switch

## When to use / when not to use

- Use Switch when the change takes effect immediately.
- Use Checkbox when the choice is saved later, or when the parent can be mixed.

## Import

`import { Switch } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

The plain handle is the default. Use `icons="selected"` for a check when on, or `icons="both"` for a cross when off and a check when on. A handle with a glyph uses the larger resting diameter. The small visual track and touch target can be combined. Compact density changes the label gap only.

| Track | Width × height | Plain off | On or marked | Pressed |
| --- | --- | --- | --- | --- |
| default | 52 × 32 px | 16 px | 24 px | 28 px |
| sm | 40 × 24 px | 12 px | 18 px | 20 px |

A hover halo follows the handle. Keyboard focus outlines the track. Press expands the handle without changing its center. Release toggles the setting, slides the handle, blends the track color and exchanges the marks. Both disabled states preserve their position and block input. There is no mixed, drag or error mode.

## Accessibility

The label wraps a native checkbox with the switch role. Click the label or press Space. Name the setting consistently across both states. Supply `aria-label` for standalone controls. The ref, id, form, name, value, checked, defaultChecked, disabled and event handlers go to the input. The wrapper receives className.

Use `onChange` for the native event or `onCheckedChange` for a boolean. Supplying both invokes the event callback first. Bind one callback per setting to avoid duplicate writes.

## Do / Don't

- Use a switch for an immediate setting and a checkbox for confirmation.
- Don't wrap the control in a second label. Pass visible text as children.
- Avoid changing the label to describe the current state. The switch already announces that state.

## Spec values used

`SwitchTokens.kt` supplies the default track and handle dimensions above, full corners, a 2 px outline, primary and on-primary for the selected pair, and surface-container-highest and outline for the unselected pair. Disabled track uses 12% on-surface. Disabled handles use 38% on-surface or surface. See `packages/tokens/src/selection.ts` for small geometry and glyph sizing. Icon options and the smaller track are AuthentiQ extensions.

## Design decisions

Compact spacing keeps 8 px between the track and its label so the 5 px focus treatment has 3 px of clearance. The handle moves on the logical inline axis so right-to-left layouts reverse naturally. The target height is 40 px or 44 px with `targetSize="touch"`. The quarter-speed ripple follows the handle. Default spatial motion handles travel and resizing. Default effects blend colors. Reduced motion applies final values immediately.

## Replaces in herald-mix-lab

Checked against `ui/src/components` at `5209d94`. Replace the behavior of `ui/switch.tsx` with checked and onCheckedChange. The new tracks use the dimensions above. The recording demo follows `record/record-bar.tsx` with Stems on, Float off, and both locked during recording and stopping. Float maps to float32 or int24. The demo only previews these options.

Keep the channel index in `channels/channel-table.tsx` when forwarding enable, bypass or lead-pin changes. The respective defaults are true, false and false. In `transport/transport-card.tsx`, hide Loop on live input and pass the full frame range for recorded material.
