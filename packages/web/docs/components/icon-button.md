---
name: IconButton
import: import { IconButton } from "@authentiq-tech/web"
summary: M3 Expressive icon button; required aria-label + icon, variant standard/filled/tonal/outlined, size xs–xl, shape round/square, selected for toggles (aria-pressed) with selectedIcon
m3: https://m3.material.io/components/icon-buttons/specs
---

# IconButton

```tsx
<IconButton aria-label="Settings" icon={<SettingsIcon />} />
<IconButton aria-label="Mute" variant="tonal" icon={<MicIcon />} selectedIcon={<MicOffIcon />}
  selected={muted} onClick={() => setMuted(!muted)} />
```

- `aria-label` is required (enforced by the type).
- Leave `selected` undefined for plain actions. Pass a boolean to make a toggle; it sets `aria-pressed`, swaps to `selectedIcon`, and morphs the shape (round → tighter, square → round).
- Variants: `standard` (toolbars, app bars), `filled` (high emphasis; as a toggle the unselected state is surface-container), `tonal`, `outlined`.
- Sizes: 32/40/56/96/136 with icons 20/24/24/32/40.

## Spec values used
Toggle colors: filled unselected surface-container + on-surface-variant, selected primary + on-primary; tonal selected secondary + on-secondary; outlined selected inverse-surface + inverse-on-surface; standard selected primary icon.
