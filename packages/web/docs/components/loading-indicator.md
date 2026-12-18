---
name: LoadingIndicator
import: import { LoadingIndicator } from "@authentiq-tech/web"
summary: A looping spinner for a wait that has no percent.
when: Wait with no known percent
category: communication
status: stable
m3: LoadingIndicatorTokens.kt
replaces: rendering waits
related: Progress
---

# LoadingIndicator

## When to use / when not to use

- Use LoadingIndicator while a view is rendering and there is no percent.
- Use Progress when the task reports a percent.
- Use Skeleton when the layout is known and only the data is missing. Skeleton is a later batch.

## Import

`import { LoadingIndicator } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

The arc rotates linearly over two slow-spatial durations. The slot and label stay fixed through container changes in either density. The disc and foreground blend with default-effects while the arc retains its phase. Reduced motion leaves a still open arc and changes color immediately. Remove the status immediately on completion, cancellation or failure and show the outcome. The host owns errors and interactive states including hover, keyboard focus, press and disabled. There is no selection or dragging.

`contained` draws the 48 primary-container disc. The indicator is primary, or on-primary-container when contained.

## Accessibility

Role is `status`. `label` is the accessible name. The icon is decorative. The loop stops when the operator prefers reduced motion.

## Do / Don't

- Do name the wait.
- Don't leave a loading indicator up after the view is ready.

## Spec values used

`LoadingIndicatorTokens.kt` uses ContainerHeight and ContainerWidth 48, ContainerShape corner full, ActiveIndicatorColor primary, ContainedContainerColor primary-container and ContainedActiveColor on-primary-container. ActiveSize is 38.

## Design decisions

AuthentiQ uses the shared SpinnerIcon arc in a 40 px box. The web stylesheet owns its single rotation so a separate icon stylesheet is optional. Keep the disc fixed. Place it on one paper parent only when content overlaps.

## Replaces in herald-mix-lab

Lab 5209d94 under `ui/src`. In `components/evaluate/evaluate-panel.tsx`, Start calls startTapAbx in `lib/abx.ts` with Stream and Radio taps and 16 trials by default (rounded and bounded to 1–30). It sends a version 2 abx start message with a.tap, b.tap and trials. Cancel sends the cancel action. In `lib/engine-messages.ts` an abx reply calls the engine store’s setAbx. Rendering disables Start and displays Rendering. Trial zero displays Trial 1 of 16. In the local study, Start and Cancel only update the outgoing request. Choose Rendering to simulate the reply. Choose Receive trial, then Finish trials to reach Trial 16 of 16. After Cancel, choose Cancelled to simulate a return to No test. The preview covers the wait and trial count only. The spinner is proposed. Lab uses text.
