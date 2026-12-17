---
name: FileDrop
import: import { FileDrop } from "@authentiq-tech/web"
summary: A dashed target for a dropped or chosen file.
when: The operator brings in a file
category: inputs
status: stable
m3: custom
replaces: calibrate drop target
related: Button
---

# FileDrop

## When to use / when not to use

- Use FileDrop when the operator drops or picks a file, such as a calibration recording.
- Use Button when the action does not take a file.

## Import

`import { FileDrop } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Resting outline is a dashed outline stroke. Dragging over the target fills secondary-container. The hidden file input is the click target.

## Accessibility

The control is a label around a file input. The label text is the name. Keyboard users activate the file picker.

## Do / Don't

- Do say which file kinds are accepted.
- Don't use a drop target for a value the operator types. Use TextField.

## Spec values used

There is no file-drop token. The target is at least 128 tall, corner large, dashed outline. The drag state is secondary-container. The label is title-small and the hint is body-medium.

## Design decisions

`onFiles` receives the `FileList` from a drop or from the picker. The component does not read the file.

## Replaces in herald-mix-lab

The calibrate drop target.
