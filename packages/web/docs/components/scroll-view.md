---
name: ScrollView
import: import { ScrollView } from "@authentiq-tech/web"
summary: A named native scroll region with draggable overlay thumbs that keep content width stable.
when: Scroll part of a screen without reflow
category: layout
status: stable
m3: custom
replaces: none
related: TopAppBar, Dialog, DataTable
---

# ScrollView

## When to use / when not to use

- Use for a bounded list, a horizontal strip or a two-axis workspace.
- Leave normal page reading to the document. Avoid wrapping widgets that already own the same scroll axis, such as a listbox.

## Import

`import { ScrollView } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

A viewport-height shell keeps the header stationary and moves page scrolling into a single named region. Use this at the app root without surrounding margins.

<!-- example: shell -->

## Props

<!-- props -->

## Variants and states

Use axis="vertical" for wrapping text, "horizontal" for a row and "both" for a wide canvas or table. Give the frame a height or max-height for vertical scrolling. Horizontal content uses its intrinsic width. The frame follows the direction of its parent. Pass dir="rtl" to override it.

The auto thumb rests quietly, gains contrast on hover or keyboard focus and grows toward the content when the pointer enters the rail. Press the rail to seek. Dragging strengthens the thumb until release. Default-effects animates width, height, color and opacity and reverses from the current value. Position follows input immediately. Reduced motion removes the decorative transition. Compact density narrows the mark while preserving its target.

Always keeps a stronger idle cue. Hidden removes both visual and pointer controls while retaining native input. No thumb appears when the contents fit. Disabled blocks ordinary user scrolling and removes the viewport from the tab order. It does not disable child controls or prevent programmatic scrolling. Selection and validation belong to the contents.

## Accessibility

Name the region with aria-label. The viewport joins the tab order when it overflows. An explicit tabIndex overrides this behavior. Tab to it and use arrows, Page Up, Page Down, Home or End as supported by the browser. On a horizontal or two-axis viewport, Left and Right move a tenth of its width. Home and End stay within the focused viewport. They use the vertical range first and otherwise move to the horizontal start or end in reading order. Child controls keep their own keys. The browser owns vertical arrows, wheel, touch, inertia and focused-child reveal. The overlay is a pointer affordance for that same region. Keep controls clear of the last 24 px along a scrollable edge. Use visible bars when overflow is otherwise hard to discover.

## Do / Don't

- Do size the frame with className and space the contents with contentClassName. The ref, onScroll, style and other DOM props address the scrolling viewport. Read scrollTop or call scrollTo on that ref.
- Don't add padding to the document when opening a Dialog. The stylesheet reserves the classic document scrollbar gutter even while the modal locks overflow. Overlay systems need no gutter. To avoid a document scrollbar entirely, bound an app shell to the viewport and put ScrollView around its flexible content.

## Spec values used

Custom. Radix Scroll Area supplies measurement and drag. AuthentiQ uses the spacing scale for a 24 px rail, 8 px end clearance, 6 px thumb, 4 px compact thumb and 8 px hover thumb. Full shape, on-surface-variant and primary roles, default-effects motion and focus-ring come from the shared tokens.

## Design decisions

Tabs, SceneBar and NavigationRail use `ScrollView.Viewport` around one semantic host. This hidden-bar form keeps direct children, focus and navigation keys on the original element. Passive tooltip text uses the same form. Prefer the full ScrollView for reading regions and for lists that need a draggable cue.

For menus and pickers, preserve the existing menu or listbox role and put one ScrollView inside it with tabIndex={-1}. The composite owns keyboard focus. Use viewportClassName for overscroll containment and contentClassName for padding around interactive rows.

Keep the host surface visible through a transparent track. The thumb moves over the viewport without changing its width. Maintain one native scrolling element per region. The document gutter rule covers Dialog, CommandPalette and sheets independently of whether they contain a ScrollView.

## Replaces in herald-mix-lab

No product migration. Lab 5209d94 uses bounded overflow in ui/src/components/guide/guide-panel.tsx and ui/src/components/strips/strip-bank.tsx. The gallery demonstrates layout with local sample data.
