---
name: EmptyState
import: import { EmptyState } from "@authentiq-tech/web"
summary: Title, help, and an action for a panel with nothing in it.
when: An empty list
category: containment
status: stable
m3: custom
replaces: ui/empty.tsx
related: Banner
---

# EmptyState

## When to use / when not to use

- Use EmptyState when a list, search, or panel has no rows, including when there are no recordings. Pair it with NoRecordingsIllustration.
- Use Banner when the page has a problem the operator must see beside other content.
- Use a dialog when the operator must answer before continuing.

## Import

`import { EmptyState } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

One layout, with optional media, help and action. Compact density reduces padding and illustration width. Padding and gaps use fast spatial motion. Illustration width follows the default spatial spring. Illustrations own entry motion and can render their final frame with `animate={false}`. Reduced motion skips interpolation.

The panel stays passive. The action owns hover, focus, press, selection and disabled feedback. Keep the same control mounted when help changes. Use FileDrop for dragging and Banner for errors.

## Accessibility

The title is text, not a live region. Put the next action in `action` so it stays a real control.

## Do / Don't

- Do say what is missing and what to do next. When there are no recordings, use EmptyState with NoRecordingsIllustration.
- Don't use an empty state as an error banner. Use Banner.

## Spec values used

Custom composition with no AndroidX component token. Use title-medium on-surface and body-medium on-surface-variant. Default padding is 24 by 40 with a 160 px illustration. Compact uses 12 by 20 and 96 px.

## Design decisions

The illustration comes from `@authentiq-tech/icons/illustrations` and is passed in `media`. This component does not pick one.

## Replaces in herald-mix-lab

At Lab revision `5209d94`, `ui/src/components/inspector/channel-page.tsx` shows “Select a channel.” when selection is absent or the channel no longer exists. Render the title alone there. The recording library example demonstrates a separate, optional action.
