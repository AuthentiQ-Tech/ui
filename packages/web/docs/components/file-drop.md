---
name: FileDrop
import: import { FileDrop } from "@authentiq-tech/web"
summary: A keyboard-accessible target for a dropped or chosen file.
when: Bring in a file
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

One target with default and compact spacing. Hover tints the surface with fast effects. Press rounds toward the small corner with fast spatial motion and starts Ripple. Keyboard focus outlines the full target immediately. File drag lifts the arrow and applies secondary-container immediately. Leave or drop returns the arrow with default spatial motion and clears the tint with fast effects. Reduced motion shows final frames.

Use children for the chosen name, error for rejection and disabled to lock both paths. The host owns selection and validation. The picker resets after delivery so the same file can be retried. The accept filter does not validate drops.

## Accessibility

The control is a label around a file input. The label text is the name. Tab to the input and press Space or Enter. Hint, chosen name and error describe the input. Keep nested content passive.

## Do / Don't

- Do say which file kinds are accepted.
- Don't use a drop target for a value the operator types. Use TextField.

## Spec values used

Custom composition with no AndroidX component token. Use corner-large, surface-container-high, title-small, body-medium and a 24 px upload icon. Minimum height is 128 px. Padding is 24 by 32 or 12 by 16 in compact density.

## Design decisions

`onFiles` receives the `FileList` from a drop or from the picker. The component does not read the file.

## Replaces in herald-mix-lab

The calibration panel consumes the first file and needs a desktop path. Keep manual path entry available in browsers. A filename alone cannot identify a local path.
