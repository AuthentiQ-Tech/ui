---
name: SceneBar
import: import { SceneBar } from "@authentiq-tech/web/audio"
summary: The scenes of a service. One is selected.
when: Switch a scene
category: audio
status: stable
m3: custom
replaces: scene bar
related: Tabs, Stepper
---

# SceneBar

## When to use / when not to use

- Use SceneBar to move through the scenes of a service.
- Use Tabs to switch panels on one page.
- Use Stepper for a setup that must be finished in order.

## Import

`import { SceneBar } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

One scene is selected. The others are enabled.

## Accessibility

The bar is a tablist. Each scene is a tab with `aria-selected`.

## Do / Don't

- Do keep one scene selected.
- Don't use SceneBar for mute or solo. Those are TransportToggles.

## Spec values used

Custom. The bar is surface-container, padding 4, fully round. A selected scene is secondary-container, 40 tall, label-large.

## Design decisions

Scenes are tabs because one is current and the rest are available. The bar does not own the scene content.

## Replaces in herald-mix-lab

The scene bar above the console.
