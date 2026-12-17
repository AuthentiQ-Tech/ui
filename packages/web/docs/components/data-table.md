---
name: DataTable
import: import { DataTable } from "@authentiq-tech/web"
summary: A table with optional header sorting.
when: Compare rows across columns
category: containment
status: stable
m3: custom
replaces: ui/table.tsx, channel-table.tsx
related: List
---

# DataTable

## When to use / when not to use

- Use DataTable when each row has the same columns.
- Use List when a row is a headline and one supporting line.
- Use a channel strip when the row is a live audio control.

## Import

`import { DataTable } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Header buttons sort when `onSort` is set. `aria-sort` follows the `sort` prop. Rows use a hairline of outline-variant.

## Accessibility

The table has an accessible name from `label`. Header cells are `columnheader`. Sortable headers are buttons.

## Do / Don't

- Do give every row a stable id.
- Don't virtualize this table. The 48-strip benchmark decides if a virtualizer is needed.

## Spec values used

There is no data-table token. The surface is surface-container, the header is label-large, and the cells are body-medium. The row rule is outline-variant.

## Design decisions

The table does not own sort state. The caller passes `sort` and `onSort`.

## Replaces in herald-mix-lab

`ui/table.tsx`, `channel-table.tsx`, and the evaluate tables.
