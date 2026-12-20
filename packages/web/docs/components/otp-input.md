---
name: OtpInput
import: import { OtpInput } from "@authentiq-tech/web"
summary: Enter or paste a one-time code with a separate slot for each digit and a single keyboard stop.
when: A numeric one-time verification code
category: inputs
status: beta
m3: custom
replaces: none
related: TextField, NumberField
---

# OtpInput

## When to use / when not to use

Use for a four or six digit one-time code. Keep delivery, expiry, retry and verification in the form. Use TextField for email addresses and other free text.

## Import

`import { OtpInput } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Typing advances the caret. Tap a digit to select it, or use arrows, Shift and Backspace. A complete paste replaces the entire value. Spaces and hyphens are ignored. The focused slot has a stronger inset outline. Selection uses the primary container. Errors use the error role. Read-only supports selection. Disabled fields skip keyboard focus.

## Accessibility

One visible label names one native textbox with a numeric keyboard and one-time-code autofill. Slots are decorative and remain in digit order in RTL. Connect help and errors with aria-describedby. Keep a separate submit action. The ref points to the input.

## Do / Don't

- Do keep leading zeroes and clear stale codes before retry.
- Don't log values or include them in URLs.

## Spec values used

Custom. [OutlinedTextFieldTokens.kt](https://raw.githubusercontent.com/androidx/androidx/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/OutlinedTextFieldTokens.kt) supplies ContainerHeight (56 dp) and CaretColor (primary). The shared fieldGeometry compact height is 44 px.

## Design decisions

The native input owns editing. Six equal slots share one row and use medium corners, 8 px gaps, title-large tabular digits and a 2 px inset focus stroke. Edits and selection update synchronously without layout motion. Each cell is part of the same touch target.

## Replaces in herald-mix-lab

None.
