---
name: SplitButton
import: import { SplitButton } from "@authentiq-tech/web"
summary: A primary action joined to a menu of related actions.
when: Pair an action with a menu
category: actions
status: stable
m3: SplitButtonSmallTokens.kt
replaces: none yet
related: Menu, Button
---

# SplitButton

## When to use / when not to use

- Use SplitButton when one action is the usual choice and a few others sit beside it.
- Use Menu when there is no primary action.
- Use Button when there is only one action.

## Import

`import { SplitButton } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

Both targets share filled (default), tonal, elevated or outlined emphasis. The optional leading icon belongs to the main action. Pressing it runs `onClick`. The chevron opens an end-aligned Menu with unique command values, labels, optional icons and disabled rows. Choosing a command runs `onSelect(value)`.

Hover, keyboard focus and press affect one target at a time. Open rounds the inner edge and turns the chevron. There is no drag or persistent selection. Use `primaryDisabled` for unavailable primary actions, an empty list for unavailable alternatives, and `disabled` for both.

## Accessibility

Tab reaches each enabled button. The primary name is `label`. Localize the default `{label} menu` with `menuLabel`. Enter, Space or Down on the chevron opens the menu. Arrows skip disabled items. Escape returns focus to the chevron.

## Do / Don't

- Keep a frequently used action on the leading side.
- Don't move the primary action into the popup when it becomes unavailable.

## Spec values used

AndroidX 41.1.19 uses `SplitButtonXSmallTokens.kt`, `SplitButtonSmallTokens.kt`, `SplitButtonMediumTokens.kt`, `SplitButtonLargeTokens.kt` and `SplitButtonXLargeTokens.kt`. See `packages/tokens/src/split-button.ts`. The gap is 2 px and outer corners are full.

| Size | Height | Leading start / end padding | Chevron width | Glyph |
| --- | --- | --- | --- | --- |
| XS | 32 | 12 / 10 | 48 | 22 |
| SM (default) | 40 | 16 / 12 | 48 | 22 |
| MD | 56 | 24 / 24 | 56 | 26 |
| LG | 96 | 48 / 48 | 96 | 38 |
| XL | 136 | 64 / 64 | 136 | 50 |

## Design decisions

Connected buttons retain independent focus rings and quarter-speed ripples. The join and half-turn use spatial motion. The popup uses Menu's borderless paper and effects timing. Reduced motion applies the final geometry immediately.

## Replaces in herald-mix-lab

No direct replacement. The Save example demonstrates local callbacks only.
