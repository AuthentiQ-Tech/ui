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

Speech, Duck and Ride stay mounted. Missing or blank strings read “No data”. Zero is a valid reading. Changes are immediate in every motion mode. The passive rows have no interaction or disabled states.

## Accessibility

The readout is a status named by `label`. The lines are plain text. Use aria-live="off" for continuous telemetry and announce meaningful events separately.

## Do / Don't

- Do write a short phrase, such as Speech open.
- Don't put a control in the readout. It only reports.

## Spec values used

Custom. Surface-container, padding 16, rounded medium, body-medium.

## Design decisions

The three lines are the decisions a monitor operator reads. Each value aligns to the end and wraps inside its row. Keep live values short so the next action stays in place.

## Replaces in herald-mix-lab

The speech, duck, and ride text in the monitor bar.
