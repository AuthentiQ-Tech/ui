---
name: DecisionReadout
import: import { DecisionReadout } from "@authentiq-tech/web/audio"
summary: The current speech, duck, and ride decisions as text.
when: Show mix decisions
category: audio
status: stable
m3: custom
replaces: monitor decision text
related: MonitorControls
---

# DecisionReadout

## When to use / when not to use

- Use DecisionReadout to say what the mixer is doing in words.
- Use LevelMeter for the level itself.
- Use Banner for a condition the whole page must show.

## Import

`import { DecisionReadout } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Speech, duck, and ride each render only when that string is set.

## Accessibility

The readout is a status named by `label`. The lines are plain text.

## Do / Don't

- Do write a short phrase, such as Speech open.
- Don't put a control in the readout. It only reports.

## Spec values used

Custom. Surface-container, padding 12, rounded medium, body-medium.

## Design decisions

The three lines are the decisions a monitor operator reads. Empty lines are omitted.

## Replaces in herald-mix-lab

The speech, duck, and ride text in the monitor bar.
