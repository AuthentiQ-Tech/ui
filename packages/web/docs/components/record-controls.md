---
name: RecordControls
import: import { RecordControls } from "@authentiq-tech/web/audio"
summary: Arm and stop a recording. The circle becomes a stop square while recording.
when: Start a recording
category: audio
status: stable
m3: custom
replaces: record bar
related: Transport, Markers
---

# RecordControls

## When to use / when not to use

- Use RecordControls to start and stop a recording.
- Use Transport to play back what was recorded.
- Use Markers to mark a moment inside the take.

## Import

`import { RecordControls } from "@authentiq-tech/web/audio"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Ready while stopped. Recording, with the button pressed, while rolling. The button shows the action available next.

## Accessibility

The group is named by `label`. The button is Record while stopped and Stop recording while rolling. It exposes `aria-pressed`.

## Do / Don't

- Do keep the record action on this button.
- Don't reuse the transport stop button for recording.

## Spec values used

Custom. The button is 40, fully round, error. Pressed is error-container. The 24 px RecordStopMorph follows the recording state.

## Design decisions

The label on the button changes with the state so the next action is the accessible name. The visible word beside it says Ready or Recording.

## Replaces in herald-mix-lab

The record bar.
