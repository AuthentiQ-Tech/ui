---
name: Combobox
import: import { Combobox } from "@authentiq-tech/web"
summary: A text field that filters a list of options.
when: Find one option by typing
category: inputs
status: stable
m3: custom
replaces: preset search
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

## Props

<!-- props -->

## Variants and states

The field filters as the operator types. Enter chooses the first match. Escape closes the list. Enabled, focus, and disabled follow the outlined text field.

## Accessibility

Role is `combobox` with `aria-autocomplete="list"`. The list is a listbox. The label is the accessible name.

## Do / Don't

- Do filter on the visible label.
- Don't hide the only way to see every option. Keep the full list when the query is empty.

## Spec values used

There is no combobox token. The field matches the outlined text field: 56 tall, corner extra-small, outline outline. The menu is surface-container at elevation level 2.

## Design decisions

Choosing an option sets `value` to that option's value and shows its label. The command palette is a later component.

## Replaces in herald-mix-lab

Preset search.
