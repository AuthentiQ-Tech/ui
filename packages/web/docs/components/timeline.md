---
name: Timeline
import: import { Timeline } from "@authentiq-tech/web/audio"
summary: Lanes of clips with a playhead. Each clip is a button.
when: Show the lanes
category: audio
status: stable
m3: custom
replaces: timeline panel
related: Markers, Transport
---

# Timeline

## When to use / when not to use

- Use Timeline to show clips on lanes and jump to one.
- Use Markers for a row of named cues.
- Use Transport to move the playhead.

## Import

`import { Timeline } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Each clip is enabled and focused. The playhead marks `playhead` from 0 to 1.

## Accessibility

The timeline is a group. Each clip is a button named by its label.

## Do / Don't

- Do keep clip start and end between 0 and 1.
- Don't draw the clips on a canvas. They have to take focus.

## Spec values used

Custom. The timeline is 160 tall, surface-container, rounded medium. Clips are 32 tall, primary-container, rounded small. The playhead is 4 wide and primary.

## Design decisions

Positions are fractions of the timeline so the component does not own the session clock. The product maps time onto 0 to 1.

## Replaces in herald-mix-lab

The timeline panel and its lanes.
