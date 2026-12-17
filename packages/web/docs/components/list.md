---
name: List
import: import { List, ListItem } from "@authentiq-tech/web"
summary: A vertical list of one-line or two-line rows.
when: Show a short stack of choices
category: containment
status: stable
m3: ListTokens.kt
replaces: marker, preset, and version lists
related: DataTable
---

# List

## When to use / when not to use

- Use List for a short stack of named rows, such as markers or presets.
- Use DataTable when the rows are a grid of columns.
- Use RadioGroup when the choice is exclusive and should stay a form control.

## Import

`import { List, ListItem } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

One line is 56 tall. A supporting line makes the row 72. Enabled, hover, focus-visible, pressed, selected, and disabled. Selected rows use secondary-container.

## Accessibility

The list is a `ul`. Each row is a button. A selected row sets `aria-current="true"`.

## Do / Don't

- Do keep the headline to one line.
- Don't use a list for a comparison of many columns. Use DataTable.

## Spec values used

`ListTokens`: one-line height 56, two-line height 72, leading icon 24, label body-large, selected container secondary-container, selected shape corner large. Disabled label on-surface at 0.38.

## Design decisions

`ListItem` is the row. `List` is only the stack. Three-line rows are not in this set.

## Replaces in herald-mix-lab

Marker, preset, and version lists.
