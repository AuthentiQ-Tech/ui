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

Each IconButton uses its state layer on hover and keyboard focus, a focus ring for keyboard input and a centered ripple on press. Selection changes the corner with default-spatial and the colors with default-effects. Solo and Bypass introduce the filled glyph with fast-effects. Mute and Link morph in place. Reduced motion shows the final shape immediately. Disabled actions keep their state and skip input. There is no drag or error state. Mute uses the error container. Solo uses the warning container. Bypass uses the tertiary container. Link uses the primary container.

## Accessibility

The group is named by `label`. Each button is a toggle with `aria-pressed`. The icons are hidden. Mute turns the speaker waves into a cross. Link shows a joined chain when pressed and two separated ends when released.

## Do / Don't

- Do pass only the callbacks the channel needs.
- Don't invent a second mute icon. These four come from the icon pack.

## Spec values used

Custom. IconButton small targets are 40 px with a 24 px glyph. They start round and use medium corners when selected. The group wraps with 8 px gaps or 6 px in compact density. The grouping and colors are AuthentiQ extensions. See [IconButton](icon-button.md) for the Material tokens. Selected fills use the error, warning, tertiary, and primary containers.

## Design decisions

Mute toggles `active` on `SpeakerMuteMorph`. Link keeps `LinkUnlinkMorph` mounted and moves the chain ends apart when the channels separate. Solo and bypass swap the outline glyph for the filled glyph.

## Replaces in herald-mix-lab

The strip has Mute, Solo and Bypass. Link is an optional library action. Supply only the callbacks available to the operator. In a linked strip, reserve space for the longest localized channel status. Toggle from mixed channels to both enabled and back. Verify the next action stays still alongside Solo. See the [paired example](../review/gallery.md).
