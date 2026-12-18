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

Each cell is a checkbox, checked when that route is in `routes`.

## Accessibility

The matrix is a group. Each checkbox is named `source to destination`, such as Pulpit to House.

## Do / Don't

- Do name sources and destinations in words.
- Don't hide a route in a color alone. The checkbox carries it.

## Spec values used

Custom. Cells use Checkbox. Headers are label-small. Source names are label-medium.

## Design decisions

ScrollView keeps wide route grids inside the panel. The horizontal thumb sits below the last row so it cannot intercept a routing change.

The matrix does not own the route list. `onToggle` tells the product the next state.

## Replaces in herald-mix-lab

The output routes grid.
