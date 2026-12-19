---
name: RoutingMatrix
import: import { RoutingMatrix } from "@authentiq-tech/web/audio"
summary: A grid of source-to-destination routes.
when: Route outputs
category: audio
status: stable
m3: custom
replaces: output routes
related: BusSection, Checkbox
---

# RoutingMatrix

## When to use / when not to use

- Use RoutingMatrix to connect sources to destinations.
- Use BusSection to watch the bus levels.
- Use Select for a single setting where no comparison across sources is needed.

## Import

`import { RoutingMatrix } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

The default `selectionMode="multiple"` uses checkboxes for independent sends. Each cell reflects membership in `routes`. Set `selectionMode="single"` for one assignment per source. Each row becomes a separate native radio group. Selecting a new destination calls `onToggle(source, destination, true)` once. Replace that source’s previous route in the same update. Activating its current destination leaves it selected.

Supply at most one route per source in single mode. The first supplied route wins if multiple are supplied. To reserve destinations across sources, pass `isDisabled` and check availability again when committing. Keep device off separate from channel assignment. Return the next list after a change. Use distinct nonempty labels on each axis. A missing handler, a disabled matrix or an individual lock disables the native input. Keep scrolling available during loss. Render EmptyState instead when no devices exist.

Hover and press anywhere on the cell label. Each choice centers its state layer and ripple around the mark. Keyboard focus draws the same circular ring as standalone Checkbox. Selection updates immediately and uses the shared Checkbox or RadioGroup mark transition. Reduced motion leaves the final mark without travel. A lock moves focus from a removed choice to the viewport and replaces the affected target so releasing a held press after recovery cannot publish a change. There is no drag or error mode. Keep rejection details in the host and preserve the last accepted list.

## Accessibility

The matrix is a group. Each choice is named `source to destination`, such as Pulpit to House. In multiple mode, Tab moves between available routes and Space toggles one. In single mode, Tab moves between rows and the arrow keys select an available destination, skipping reserved channels. Radio groups are scoped to the matrix instance. Header cells identify both axes. Keep the source column pinned and provide room for at least one whole destination alongside it.

## Do / Don't

- Do name sources and destinations in words.
- Don't hide a route in a color alone. The checkbox carries it.

## Spec values used

Custom grid. AndroidX `CheckboxTokens.kt` supplies the 18 px box and 40 px state layer through Checkbox. AuthentiQ adds the 44 px touch option. The grid reserves 104 px for label-medium sources. Destination columns divide the remaining space into whole slots with a minimum width of 80 px for names or 64 px for one to three digit channel numbers. Compact spacing leaves 6 px above and below each target.

## Design decisions

ScrollView keeps wide route grids inside the panel. Keyboard focus reveals the whole destination beside the pinned source. Pointer focus leaves the target in place through release. The horizontal thumb sits below the last row so it cannot intercept a routing change.

The matrix does not own the route list. `onToggle` tells the product the next state.

## Replaces in herald-mix-lab

Lab uses device and channel selectors in `components/monitor/output-routes.tsx`. Use single mode for the console’s shared interface and multiple mode for independent sends. Keep the left and right channels distinct, reserve occupied numbers and turn off the device separately. Independent sends in the basic example have no such constraint.
