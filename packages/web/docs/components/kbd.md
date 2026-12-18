---
name: Kbd
import: import { Kbd } from "@authentiq-tech/web"
summary: A keycap for a shortcut hint.
when: Show a keyboard shortcut
category: selection
status: stable
m3: custom
replaces: shortcut hints
related: Tooltip
---

# Kbd

## When to use / when not to use

- Use Kbd beside an action to show its shortcut.
- Use Button when the key itself is the control.

## Import

`import { Kbd } from "@authentiq-tech/web"`

## Examples

<!-- example: basic -->

<!-- example: seek -->

## Props

<!-- props -->

## Variants and states

| Surface | Fill | Text |
| --- | --- | --- |
| soft (default) | surface-container | on-surface-variant |
| tonal | secondary-container | on-secondary-container |
| inverse | inverse-surface | inverse-on-surface |

Use `sm` (20 px) inside hints, `md` (24 px, default) inline and `lg` (32 px) in shortcut guides. Size and surface changes transition in place. A pressed cap travels down 2 px, loses its contact shadow and takes the primary pair. Release reverses the change. Disabled takes priority. Reduced motion removes travel and transitions.

## Accessibility

Use one native `kbd` per key beside the visible command name. Expand unfamiliar symbols in the description. The cap stays outside the tab order. The command owns keyboard handling, availability, focus and any `aria-keyshortcuts`. Always reset held state on blur and release.

## Do / Don't

- Do preserve modifier order and platform names.
- Don't let shortcut hints install global listeners or capture text editing.

## Spec values used

There is no M3 keyboard token file. Small and medium use label-small and extra-small corners. Large uses label-large and small corners. All use contact elevation, fast spatial travel and default effects. Travel comes from `hint` in `packages/tokens/src/selection.ts`.

## Design decisions

Keycaps are passive, borderless and opaque. The host supplies `pressed` and `disabled`. Hover, selection, drag and focus remain on the command.

## Replaces in herald-mix-lab

At `5209d94`, `ui/src/lib/use-console-keys.ts` maps M to markers, A to A/B, slash to the command palette and Space to play or pause. File arrows seek 5 seconds or 30 with Shift, clamped to the transport. Ctrl or Command with Z undoes, adding Shift redoes. Alt with 1–9 recalls an existing scene.

Device monitoring uses 1–5 for stream, radio, raw, selected group and selected channel. Group requires a non-ignored role. For files or active recording, `engine-record.ts` and `use-marker-keys.ts` assign 1–5 to worship, sermon, prayer, announcements and other. B, G and L mark bad, good and lead. N focuses the note. Respect typing targets and ignore repeated marker shortcuts. The docs only display mappings.
