---
name: Tooltip
import: import { Tooltip } from "@authentiq-tech/web"
summary: A plain hint or a rich tip with a title on a control.
when: A short hint
category: selection
status: stable
m3: PlainTooltipTokens.kt
replaces: console fader hints
related: Kbd
---

# Tooltip

## When to use / when not to use

- Use Tooltip for a short name or explanation of a control.
- Use a visible label when the text is required to use the control.
- Use Kbd inside the tip when the hint includes a shortcut.

## Import

`import { Tooltip } from "@authentiq-tech/web"`

## Examples

<!-- example: plain -->

<!-- example: rich -->

<!-- example: action -->

## Props

<!-- props -->

## Variants and states

| Content | Default | Compact | Opening |
| --- | --- | --- | --- |
| Plain | 24 px minimum, 8 × 4 px padding | 20 px minimum, 6 × 2 px padding | Hover or focus |
| Rich with title | 16 px padding | 12 px padding | Hover or focus |
| Rich with title and action | 16 px padding | 12 px padding | Click, tap, Enter or Space |

Use `side` to prefer top, right, bottom or left. The overlay can flip or shift to fit. Pass `open` and `onOpenChange` together to control it. A disabled native trigger cannot receive focus. Put essential reasons in visible text.

## Accessibility

Descriptive hints use Radix Tooltip with a 400 ms hover delay, immediate keyboard focus, hoverable content and Escape dismissal. Keep controls out of the body. Give each trigger its own accessible name and forward its ref and events.

Providing a focusable `action` switches rich help to a named nonmodal Radix Popover. Use a dedicated help trigger. Focus moves inside on activation. Escape returns to the trigger. To close from the action, set controlled open to false. Avoid hover-only instructions on touch screens.

## Do / Don't

- Do pair a shortcut with the command name.
- Don't put errors, required instructions or the only way to reach a command inside a tip.

## Spec values used

`PlainTooltipTokens.kt` supplies inverse-surface, inverse-on-surface, extra-small corners and body-small. The plain baseline uses a 40 px minimum width, 24 px minimum height and 8 × 4 px padding. `RichTooltipTokens.kt` specifies surface-container, medium corners, level 2, title-small, body-medium and label-large actions. Both cap at 320 px.

## Design decisions

Passive hints use the hidden-bar ScrollView.Viewport to preserve a single description on the trigger. Actionable help uses a bounded ScrollView. Keep descriptions short enough to read at the smallest supported width.

Rich help substitutes raised borderless paper for level 2. Use `solid` over moving imagery. Plain hints stay opaque. The portal stays inside the nearest theme. The 4 px gap, 12 px viewport inset and hover delay live in `hint` in `packages/tokens/src/selection.ts`. Compact spacing is an extension. The overlay scales from the resolved side and fades with default effects on entry and fast effects on exit. Reduced motion skips both.

## Replaces in herald-mix-lab

At `5209d94`, `ui/src/components/channels/console-mark.ts` reads `consoleFaders[index - 1]`. The channel table uses the native title `Console fader N%` with `Math.round(fader * 100)` for numeric readings, including zero. Omit the hint for missing values. The docs use focusable channel buttons with sample values. Keep selection separate from the tooltip.
