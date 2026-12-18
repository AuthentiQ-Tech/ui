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

Speech, Duck and Ride stay mounted. Missing or blank strings read “No data”. Zero is a valid reading. Changes are immediate in every motion mode. The passive rows have no interaction or disabled states. The default stacked layout fits an inspector. Use `layout="inline"` in a monitor bar. It switches to three columns at 28 rem of inner width. Compact density tightens row spacing.

## Accessibility

The readout is a status named by `label`. The lines are plain text. Signal input defaults to `aria-live="off"` so frequent readings stay quiet. Announce meaningful events separately. Set the same attribute on duplicate views.

## Data and real-time

Pass `frame` as a complete `DecisionFrame` or `Signal<DecisionFrame | null>`. This takes precedence over the three text props. Use the text props for partial or translated reports.

- `speechActive` selects Active or Idle.
- `duckDepth` displays two decimal places with no unit.
- `vocalRideDb` displays signed tenths in dB. Nonfinite values and readings at or below −100 display −∞ dB.

Updates coalesce before paint. An idle source retains the last frame. Send null on explicit loss to clear all three values together. Replace the signal when switching sources. The first new snapshot replaces the previous one immediately.

## Do / Don't

- Do write a short phrase, such as Speech open.
- Don't put a control in the readout. It only reports.

## Spec values used

Custom. Surface-container, padding 16, rounded medium, label-medium and title-small.

## Design decisions

The three lines are the decisions a monitor operator reads. Each value aligns to the end and wraps inside its row. Keep live values short so the next action stays in place.

## Replaces in herald-mix-lab

The speech, duck, and ride text in the monitor bar.
