---
name: TransportToggles
import: import { TransportToggles } from "@authentiq-tech/web/audio"
summary: Mute, solo, bypass, and link for one channel. Mute and link morph their icons.
when: Mute or solo
category: audio
status: stable
m3: custom
replaces: mute, solo, bypass, link buttons
related: IconButton, Fader
---

# TransportToggles

## When to use / when not to use

- Use TransportToggles for the mute, solo, bypass, and link buttons on a channel.
- Omit a callback to hide that button.
- Use IconButton for a one-off icon action.

## Import

`import { TransportToggles } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Each button is enabled, hover, focus-visible, pressed, and disabled. Mute uses the error container. Solo uses the warning container. Bypass uses the tertiary container. Link uses the primary container.

## Accessibility

The group is named by `label`. Each button is a toggle with `aria-pressed`. The icons are hidden. Mute turns the speaker waves into a cross. Link shows a joined chain when pressed and two separated ends when released.

## Do / Don't

- Do pass only the callbacks the channel needs.
- Don't invent a second mute icon. These four come from the icon pack.

## Spec values used

Custom. Each hit target is 40, fully round. Selected fills use the error, warning, tertiary, and primary containers.

## Design decisions

Mute toggles `active` on `SpeakerMuteMorph`. Link keeps `LinkUnlinkMorph` mounted and moves the chain ends apart when the channels separate. Solo and bypass swap the outline glyph for the filled glyph.

## Replaces in herald-mix-lab

The mute, solo, bypass, and link buttons on the strip.
