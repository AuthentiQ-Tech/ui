---
name: Chip
import: import { Chip } from "@authentiq-tech/web"
summary: Assist, filter, input, and suggestion chips with default and touch sizes.
when: A compact action or filter
category: selection
status: stable
m3: AssistChipTokens.kt
replaces: none yet
related: SegmentedButton, Badge
---

# Chip

## When to use / when not to use

- Use an assist chip for a small action, such as share.
- Use a filter chip for a toggle that stays in a row of filters.
- Use an input chip for a chosen value that can be removed.
- Use a suggestion chip for a proposed value the operator can accept.
- Use SegmentedButton when the choices are exclusive and few.

## Import

`import { Chip } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

## Props

<!-- props -->

## Variants and states

| Variant | Activation | Surface |
| --- | --- | --- |
| assist (default) | Run onClick once | Flat or elevated |
| filter | Update the controlled selected value from onClick | Flat or elevated, tonal when selected |
| input | Call the required onRemove callback | Filled with a close glyph |
| suggestion | Accept a proposed value through onClick | Flat or elevated |

Each variant supports a decorative leadingIcon, default 32 px height and touch 44 px height. Long labels truncate inside the parent width. All support enabled, hover, keyboard focus, pressed and disabled. Only filters expose persistent selection. There is no error or drag mode.

## Accessibility

Every chip is a native button. Enter and Space activate it. A filter reports aria-pressed. Input chips also accept Delete and Backspace. The entire input chip is one remove action. Give it a name such as “Remove Piano”. The parent updates the list and moves focus to the next chip, the field or a restore action. The docs demonstrate focus returning to the restored chip.

## Do / Don't

- Keep the label short and use one action per chip. A leading icon is decorative.
- Don't attach a second removal handler to onClick. An input chip calls onRemove first, then the optional onClick.
- Use a single-choice control for mutually exclusive options.

## Spec values used

`AssistChipTokens.kt`, `FilterChipTokens.kt`, `InputChipTokens.kt` and `SuggestionChipTokens.kt` supply 32 px height, small corners, label-large type and 18 px icons. Unselected chips use outline-variant. Selected filters pair secondary-container and on-secondary-container. Disabled content uses 38% on-surface and disabled outlines use 12%. The 44 px touch size and soft shadow treatment extend these tokens. See `packages/tokens/src/selection.ts` and `paper.ts`.

## Design decisions

Reserve the check slot so adjacent filters stay put. Without a leading icon the unselected label shifts by half the icon and gap, mirrored in right-to-left layouts. With an icon the check replaces it in place. Press tightens corners, settles the shadow and starts the quarter-speed ripple. Spatial motion handles shape, icon scale and label movement. Effects timing blends ink and elevation. Reduced motion shows the final state immediately.

## Replaces in herald-mix-lab

No direct replacement at `5209d94`. The docs use Vocal, Keys and Ambience from `ui/src/components/channels/roles.ts` for a local multi-filter example. Keep role assignment in the Select in `channels/channel-table.tsx`. Changing a filter never writes a channel role.
