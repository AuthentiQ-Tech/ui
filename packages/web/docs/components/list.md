---
name: List
import: import { List, ListItem } from "@authentiq-tech/web"
summary: A vertical list of one-line or two-line rows.
when: A short list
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

ListItem accepts a required `headline`, optional `supporting` text, non-interactive `leading` and `trailing` content, `selected` and native button props including `disabled` and `onClick`. List forwards its props and ref to the list element.

| Density | One line | Two lines |
| --- | --- | --- |
| Default | 56 px | 72 px |
| Compact | 44 px | 60 px |

Set `data-density="compact"` on the list or an ancestor. Rows grow for large artwork or wrapped labels. With 16 rem or less available, trailing details sit under the label.

Hover and keyboard focus tint the row. Focus adds an inset ring. Press tightens the corners with fast-spatial motion and starts the bounded quarter-speed ripple. Selection fades the check in a reserved slot and changes the surface to secondary-container. The size and check use default-spatial, paint uses default-effects. Disabled rows suppress interaction and retain the current mark. Reduced motion applies the result immediately. Dragging and error handling belong to the host.

## Accessibility

The list is a `ul`. Each row is a button. A selected row sets `aria-current="true"`. Tab skips disabled buttons. Enter and Space request activation. Keep one current row per sequence.

## Do / Don't

- Do keep headlines short. Place secondary actions outside the button.
- Don't use a list for a comparison of many columns. Use DataTable.

## Spec values used

`ListTokens`: one-line height 56, two-line height 72, leading icon 24, label body-large, selected container secondary-container, selected shape corner large. Disabled label on-surface at 0.38.

## Design decisions

`ListItem` is the row. `List` is only the stack. Use one or two lines of content. Compact heights and the reserved check are AuthentiQ extensions. See rowGeometry in packages/tokens/src/selection.ts.

## Replaces in herald-mix-lab

At revision `5209d94`, `ui/src/components/record/marker-bar.tsx` disables seek during live input. `shell/marker-menu.tsx` sends the original frame to actions.seek then closes. Format the 48 kHz frame count as minutes and seconds with two decimals using `components/format.ts`. Keep channel and note when present. The docs simulate this without an engine.

In `versions/version-panel.tsx`, picking an ID loads the comparison. Restore is separate. In `presets/preset-library.tsx`, keep Load and Download as distinct buttons. A single ListItem cannot wrap those actions.
