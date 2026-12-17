---
name: Select
import: import { Select } from "@authentiq-tech/web"
summary: A labeled list that opens under the field.
when: One choice from a long list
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

## Props

<!-- props -->

## Variants and states

Closed and open. Enabled, hover, focus-visible, and disabled. The selected option uses secondary-container.

## Accessibility

The field is a button with `aria-haspopup="listbox"`. The menu is a listbox. Arrow keys move the selection and skip disabled options. Escape closes the menu.

## Do / Don't

- Do keep option labels short.
- Don't use a select for two or three options that fit on one line. Use SegmentedButton.

## Spec values used

There is no select token file. The field is 56 tall, corner extra-small, outline outline, label body-small, value body-large. The menu is surface-container at elevation level 2. The icon is `ChevronDownIcon` at 24.

## Design decisions

The listbox is built with the menu colors so Select does not wait for the overlay batch. Disabled options stay in the list and are skipped by the keyboard.

## Replaces in herald-mix-lab

`ui/select.tsx` and the source and route selects.
