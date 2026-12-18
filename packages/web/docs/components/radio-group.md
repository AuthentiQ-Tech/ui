---
name: RadioGroup
import: import { RadioGroup } from "@authentiq-tech/web"
summary: One choice from a labeled set of radio buttons.
when: Exactly one option in a set
category: inputs
status: stable
m3: RadioButtonTokens.kt
replaces: setup/done-step.tsx
related: Checkbox, SegmentedButton
---

# RadioGroup

## When to use / when not to use

- Use RadioGroup when one option in a short list is selected.
- Use SegmentedButton when the choices sit in one row and stay visible.
- Use Select when the list is long.

## Import

`import { RadioGroup } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Supply a controlled `value` and update it in `onValueChange`. Each item has a unique value, label and optional disabled flag. To start unselected use a value outside the set. Choosing the current option again leaves it selected.

The default vertical layout stacks options. Horizontal wraps onto another line when space is limited. The default target is 40 px and the touch target is 44 px. Compact density changes gaps only.

The selected and unselected marks support hover, keyboard focus, press, error and disabled. Disable a single item or the whole set. A disabled selected option keeps its dot and is excluded from form submission. There is no mixed or drag state.

## Accessibility

The fieldset exposes a named radiogroup and its orientation. The ref and extra attributes belong to the fieldset. Native radio inputs share a name. Provide a distinct `name` for each group within a form or accept the generated name. Arrow keys move selection across enabled options and Space selects the focused choice. Required uses native form validation. Error sets `aria-invalid` on the group. Connect an explanatory message using `aria-describedby`.

## Do / Don't

- Use horizontal layout for short labels and vertical layout for longer descriptions.
- Don't use the same name for independent groups. Don't clear the selected choice on a second press.

## Spec values used

`RadioButtonTokens.kt` uses a 20 px ring and 40 px state layer. The selected role is primary. Unselected uses on-surface-variant and disabled uses on-surface at 38%. The inner dot is 10 px. The 44 px touch target and group error color are AuthentiQ extensions.

## Design decisions

Selection moves by scaling the outgoing and incoming dots in place, including across wrapped lines. The ring blends color using default effects. Press contracts the mark and triggers a centered quarter-speed ripple. Reduced motion applies final values immediately. The label and feedback treatment are shared with Checkbox in `choice.tsx`.

## Replaces in herald-mix-lab

At `5209d94`, `setup/done-step.tsx` uses `SERVICE_PRESETS` from `lib/setup.ts`. Preserve the name `service-preset` and values `worship-sunday` (initial), `conference` and `choir-service`. Selection changes the draft only. Done loads the picked preset and then completes setup on success. The playground simulates Done locally. Network access, busy state and error handling stay in the product.
