---
name: Markers
import: import { Markers } from "@authentiq-tech/web/audio"
summary: A row of marker jumps. Each kind uses its own icon.
when: Jump to a cue
category: audio
status: stable
m3: custom
replaces: marker bar
related: Timeline, RecordControls
---

# Markers

## When to use / when not to use

- Use Markers to jump to a named cue.
- Use Timeline to see cues on the lanes.
- Use SceneBar to change the service scene.

## Import

`import { Markers } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Each marker is a button. Kinds are marker, lead, bad, good, worship, sermon, prayer, announcements, other, and note.

## Accessibility

The row is a group. Each button name is the marker label, with the kind icon hidden as decoration.

## Do / Don't

- Do give every marker a short label, such as Sermon start.
- Don't encode the kind only in color. The icon carries it.

## Spec values used

Custom. Buttons are 40 tall, fully round, surface-container, label-large, icon 24.

## Design decisions

The kind selects the icon from the marker set. The label is the accessible name. Hovering or focusing the button lifts the cue.

Herald Mix Lab uses L for the selected lead channel, B and G for bad and good passages, and N to focus the note field. Enter commits a nonempty note. Keys 1 through 5 mark Worship, Sermon, Prayer, Announcements and Other in order. These shortcuts belong to the product. The library renders jumps and leaves keyboard shortcuts to the host.

## Replaces in herald-mix-lab

The marker bar.
