---
name: DataTable
import: import { DataTable } from "@authentiq-tech/web"
summary: A table with optional header sorting.
when: Compare rows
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

Each DataTableColumn has an `id`, `header` and `cell(row)`. Use `align="end"` for tabular figures. Keep signed values and their units together with `dir="ltr"` in a bidirectional layout. Set `sortable: false` on a static column.

Static headers become buttons when `onSort` is set. `sortDisabled` locks those buttons and retains the sort cue. The caller owns sorting, selection and the empty message. With `onRowSelect`, the current row has a leading mark in addition to the tonal fill. A table without row selection leaves rows passive.

Hover previews the sort glyph. Focus adds a ring. Press contracts the corners and starts the quarter-speed ripple. Direction changes crossfade and turn the two glyphs within a fixed slot. Selection grows the leading mark. Paint uses default-effects, geometry uses default-spatial and press uses fast-spatial. Reduced motion skips movement. Data and sort order update immediately. Keep errors and dragging with their owning controls.

## Accessibility

The table has an accessible name from `label`. Header cells are `columnheader`. Sortable headers are buttons with aria-sort on the header cell. Tab reaches enabled headers and selectable rows. Press Enter or Space to activate. A child control owns its own keyboard events. Clicks bubble to select the row unless the child stops propagation.

## Do / Don't

- Do give every row a stable id.
- Don't virtualize this table. The 48-strip benchmark decides if a virtualizer is needed.

## Spec values used

There is no data-table token. The surface is surface-container, the header is label-large, and the cells are body-medium. Row rules mix outline-variant at 48%. Default header and body heights are 52 and 48 px. Compact density uses 48 and 40 px. Set data-density="compact" on the container. Larger children expand the row. See rowGeometry in packages/tokens/src/selection.ts.

## Design decisions

ScrollView manages both axes inside the table frame. Set a height constraint on the frame for a long table. Use the ref on the viewport to restore position after sorting.

The table does not own sort state. The caller passes `sort` and `onSort`.

## Replaces in herald-mix-lab

At revision `5209d94`, `ui/src/components/channels/channel-table.tsx` selects by channel index. Use its string form as the row ID. Keep the zero-padded channel number in the first cell. Channel names commit on blur and Enter blurs. Trim ranges from −60 to +12 dB in 0.1 dB steps. Pan ranges from −1 to 1 in 0.01 steps. Hold drafts locally and send rounded values only on commit.

The local study demonstrates selection and trim. The host retains role changes, enable, bypass, pin, meter updates and permissions. Keep changing signal data opaque and unsmoothed. The table primitive does not connect to the engine.
