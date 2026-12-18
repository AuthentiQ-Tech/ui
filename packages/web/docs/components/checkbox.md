---
name: Checkbox
import: import { Checkbox } from "@authentiq-tech/web"
summary: Checkbox with a label, an error color, and an indeterminate dash.
when: On, off, or mixed
category: inputs
status: stable
m3: CheckboxTokens.kt
replaces: setup confirm and archive checks
related: RadioGroup, Switch
---

# Checkbox

## When to use / when not to use

- Use Checkbox for an independent option, or for a parent that can be mixed.
- Use Switch when the change happens immediately.
- Use RadioGroup when exactly one option in a set is selected.

## Import

`import { Checkbox } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

A checkbox supports a visible label or a standalone mark with an accessible name. The default target is 40 px. Use `targetSize="touch"` for 44 px. Compact density tightens the gap without shrinking the target.

Use `checked` with `onChange` or supply `defaultChecked` for a native uncontrolled input. For a parent checkbox, derive checked from all children and indeterminate from a partial selection. The dash takes visual precedence over the check. The browser clears indeterminate when activated. Update the children from `event.target.checked` and derive the next parent state.

Enabled, hover, keyboard focus, pressed, error and disabled apply to empty, checked and mixed states. Disabled wins over error. There is no drag mode.

## Accessibility

The native input receives the ref, name, value, required, disabled and event props. The wrapper receives `className`. Space toggles a focused checkbox. Label activation works across the whole row. Include `aria-label` on a standalone checkbox. Use `aria-describedby` for the error message. The error prop sets `aria-invalid`. The mixed property affects presentation and the accessible state. Native form submission still follows checked.

## Do / Don't

- Keep labels short and name both ends of standalone routing choices.
- Don't use a dash to represent a third independent value. Use RadioGroup to choose among three values.

## Spec values used

`CheckboxTokens.kt` uses an 18 px box and mark, a 2 px outline, a 40 px state layer, primary and on-primary for selection, on-surface-variant for the empty outline and 38% on-surface for disabled. Error uses error and on-error. The soft paper treatment retains the existing extra-small 4 px corner in place of the 2 px spec corner.

## Design decisions

The label starts a quarter-speed ripple inside the circular target. A press contracts the mark. Default spatial motion draws the check and scales the dash. Default effects blend ink and opacity. Reduced motion renders the end state immediately. Shared geometry and feedback live in `choice.tsx`.

## Replaces in herald-mix-lab

At `5209d94`, `setup/role-step.tsx` starts with every channel unconfirmed and enables Next only for a nonempty, fully confirmed list while idle. The playground simulates that gate with three local channels. Role suggestions, persistence and navigation stay in the product. `setup/link-step.tsx` keeps suggested pairs unchecked and new manual pairs checked. `shell/archive-fields.tsx` writes Shadow mode into the draft on change. Preserve the product handlers and the standalone names in RoutingMatrix.
