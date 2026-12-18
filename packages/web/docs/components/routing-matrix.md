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
- Use Select when one destination is enough.

## Import

`import { RoutingMatrix } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Each cell reflects membership in `routes`. Return the next list after a change. Use distinct nonempty labels on each axis. A missing handler, a disabled matrix or an individual lock disables the native input. Keep scrolling available during loss. Render EmptyState instead when no devices exist.

Hover and press anywhere on the cell label. Checkbox centers its state layer and ripple around the mark. Keyboard focus draws the same circular ring as standalone Checkbox. Selection updates immediately and uses the shared Checkbox mark transition. Reduced motion leaves the final mark without travel. A lock replaces the affected target so releasing a held press after recovery cannot publish a change. There is no drag or error mode. Keep rejection details in the host and preserve the last accepted list.

## Accessibility

The matrix is a group. Each checkbox is named `source to destination`, such as Pulpit to House. Tab moves between available routes and Space requests the opposite value. Header cells identify both axes. Keep the source column pinned and provide room for at least one whole destination alongside it.

## Do / Don't

- Do name sources and destinations in words.
- Don't hide a route in a color alone. The checkbox carries it.

## Spec values used

Custom grid. AndroidX `CheckboxTokens.kt` supplies the 18 px box and 40 px state layer through Checkbox. AuthentiQ adds the 44 px touch option. The grid reserves 104 px for label-medium sources and 80 px for label-small destinations. Compact spacing leaves 6 px above and below each target.

## Design decisions

ScrollView keeps wide route grids inside the panel. The horizontal thumb sits below the last row so it cannot intercept a routing change.

The matrix does not own the route list. `onToggle` tells the product the next state.

## Replaces in herald-mix-lab

Lab uses device and channel selectors in `components/monitor/output-routes.tsx`. A matrix is an alternative for a single interface. Keep the left and right channels distinct, reserve occupied numbers and turn off the device separately. Independent sends in the basic example have no such constraint.
