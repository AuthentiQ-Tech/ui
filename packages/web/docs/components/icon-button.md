---
name: IconButton
import: import { IconButton } from "@authentiq-tech/web"
summary: Icon-only button. aria-label is required. selected makes it a toggle.
when: Icon action or on/off toggle
category: actions
status: stable
m3: IconButtonTokens.kt
replaces: ui/src/components/ui/toggle.tsx
related: Button
---

# IconButton

## When to use / when not to use

- Use IconButton when the action is an icon with an accessible name.
- Pass `selected` only for a toggle. Leave it undefined for a one-shot action.
- Use Button when the action needs a visible text label.
- Use TransportToggles for mute, solo, bypass, and link once that component exists.

## Import

`import { IconButton } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->
<!-- example: toggle -->

## Props

| Name | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| aria-label | string | yes | | Accessible name. Icon buttons have no visible text. |
| icon | ReactNode | yes | | Icon shown in the resting state. |
| variant | "standard" \| "filled" \| "tonal" \| "outlined" | no | standard | Emphasis level. |
| size | "xs" \| "sm" \| "md" \| "lg" \| "xl" | no | sm | 32, 40, 56, 96, and 136. |
| shape | "round" \| "square" | no | round | Selected state morphs the corner. |
| selected | boolean | no | | Makes the button a toggle and sets aria-pressed. |
| selectedIcon | ReactNode | no | icon | Icon shown while selected. |

## Variants and states

Enabled, hover, focus-visible, pressed, disabled, and selected. A boolean `selected` sets `data-selected` and `aria-pressed`.

## Accessibility

Role is `button`. `aria-label` is required. When `selected` is set, `aria-pressed` is true or false. Keyboard focus shows `focus-ring`.

## Do / Don't

- Do pass `aria-label` even when the icon seems obvious.
- Don't use IconButton as a toggle without `selected`. A missing `selected` is a plain action and has no pressed state.

## Spec values used

`IconButtonTokens` sizes match the common button: 32, 40, 56, 96, 136. Filled selected uses `primary` and `on-primary`. Tonal selected uses `secondary` and `on-secondary`. Outlined selected uses `inverse-surface` and `inverse-on-surface`. Standard selected tints the icon `primary`. Disabled content is on-surface at 38 percent.

## Design decisions

`selected` is optional on purpose. Undefined means the button is not a toggle, so `aria-pressed` is omitted. The filled glyph belongs in `selectedIcon`.

## Replaces in herald-mix-lab

`ui/src/components/ui/toggle.tsx` for icon toggles. Labeled toggles use Button or SegmentedButton.
