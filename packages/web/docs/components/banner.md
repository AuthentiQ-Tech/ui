---
name: Banner
import: import { Banner } from "@authentiq-tech/web"
summary: A page-level status in info, success, warning, or error.
when: A page condition
category: communication
status: stable
m3: custom
replaces: ui/alert.tsx
related: EmptyState, StatusIndicator
---

# Banner

## When to use / when not to use

- Use Banner for a condition that stays on the page, such as a license or autosave warning.
- Use EmptyState when the whole panel is empty.
- Use Snackbar for a temporary confirmation.

## Import

`import { Banner } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

`info`, `success`, `warning`, and `error`. The icon enters from one spacing step below with default-spatial. Changing tone updates the text immediately and blends the icon’s paired colors with default-effects. A new mark enters in the same slot. Reduced motion skips both animations.

The optional action wraps below long messages. Compact density tightens padding and gaps with fast spatial motion. Use an XS text Button with its standard colors for every tone. Hover, focus-visible, press and disabled feedback belong to the button. The passive panel has no drag or selection state.

## Accessibility

Role is `status`. The message is the text. Do not put the only copy of a destructive warning in a color alone. The words carry it.

## Do / Don't

- Do name the condition in the sentence.
- Don't use a banner for a field error. Use the field's error text.

## Spec values used

There is no banner token file. The row uses surface-container and on-surface. The 32 px circle uses secondary-container for info and the success, warning or error container for the other tones. Pair each with its on-container role. Default padding is 16 by 12 px and compact is 12 by 8 px. Shape is corner large. Type is body-medium.

## Design decisions

Keep the fill opaque over busy content. Each tone has a decorative 20 px mark centered beside the text. Localizing color to the icon keeps stacked alerts quiet. State the condition in words.

## Replaces in herald-mix-lab

Lab 5209d94, under `ui/src`. The engine store in `stores/engine-store.ts` appends a level and message with an ID, retaining five alerts. In `components/mix-console.tsx`, Alerts translates each message and Dismiss calls dismissAlert(id). The local study simulates failures from license, calibration, preset and version panels with English copy. A sixth alert evicts the oldest. Dismissing one preserves the other IDs. The study moves focus to a neighboring dismiss button or Replay failures after the last dismissal. No engine requests run.
