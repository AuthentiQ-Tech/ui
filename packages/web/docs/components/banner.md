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

`info`, `success`, `warning`, and `error`. The icon enters from one spacing step below with default-spatial. Changing tone updates the text immediately and blends the paired colors with default-effects. A new mark enters in the same slot. Reduced motion skips both animations.

The optional action wraps below long messages. Compact density tightens padding and gaps. For info, success and warning use a text Button with text-current. On error use bg-surface and text-on-surface for extra contrast under the state layer. Hover, focus-visible, press and disabled feedback belong to the button. The passive panel has no drag or selection state.

## Accessibility

Role is `status`. The message is the text. Do not put the only copy of a destructive warning in a color alone. The words carry it.

## Do / Don't

- Do name the condition in the sentence.
- Don't use a banner for a field error. Use the field's error text.

## Spec values used

There is no banner token file. Info is surface-container. Success, warning, and error use their container and on-container roles. Shape is corner large. Type is body-medium.

## Design decisions

Keep the fill opaque over busy content. Each tone has a decorative 20 px mark alongside the first line. State the condition in words.

## Replaces in herald-mix-lab

Lab 5209d94, under `ui/src`. The engine store in `stores/engine-store.ts` appends a level and message with an ID, retaining five alerts. In `components/mix-console.tsx`, Alerts translates each message and Dismiss calls dismissAlert(id). The local study simulates two failures from `components/shell/license-panel.tsx` and `components/monitor/calibrate-panel.tsx`. Dismissing one preserves the other. No engine requests run.
