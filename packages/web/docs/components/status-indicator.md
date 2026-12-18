---
name: StatusIndicator
import: import { StatusIndicator } from "@authentiq-tech/web"
summary: A colored lamp with a short status label.
when: A connection state
category: selection
status: stable
m3: custom
replaces: connection and speech lamps
related: Badge
---

# StatusIndicator

## When to use / when not to use

- Use StatusIndicator for a named state: connected, warning, error, info, or idle.
- Use Badge for a count or an unlabeled dot.

## Import

`import { StatusIndicator } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

| Status | Plain role | Example |
| --- | --- | --- |
| neutral | on-surface-variant | Idle |
| info | primary | Connecting |
| success | success | Connected |
| warning | warning | Unstable |
| error | error | Offline |

Use `plain` (default) inline or `tonal` on a borderless container. The lamp is 8 px at `sm`, 10 px at `md` (default) and 12 px at `lg`. The label follows label-medium, label-large and title-medium. A single halo accompanies a state change. Set `animate={false}` for rapid changes. Reduced motion skips the cue and transitions.

## Accessibility

Prefer visible text. When nearby text already explains the lamp, omit children and supply `aria-label`. The lamp graphic is decorative inside the named span. The default span stays outside the tab order and does not announce every update.

## Do / Don't

- Do reserve live announcements for meaningful changes.
- Don't rely on color alone or pulse continuously during monitoring.

## Spec values used

This custom component has no AndroidX token file. Tonal variants pair each container with its on-container role. Neutral uses surface-container-highest. Motion uses default spatial, default effects and slow effects with `indicatorMotion` in `packages/tokens/src/selection.ts`.

## Design decisions

The lamp and text share currentColor. Size and tone transition on the existing elements. Only the halo restarts. The indicator is passive and has no focus, hover, press, drag, selection or disabled state.

## Replaces in herald-mix-lab

Map engine connection to Connected or Offline and the independent console link to Console linked or Console down in `shell/top-bar.tsx`. Use Speech active or Speech idle from `decision.speechActive` in `monitor/monitor-card.tsx`. Disable animation for speech. Keep gain, duck depth and ride values in their own readouts.
