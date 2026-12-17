---
name: Button
import: import { Button } from "@authentiq-tech/web"
summary: M3 Expressive common button; variant filled/tonal/elevated/outlined/text, size xs/sm/md/lg/xl, shape round/square, leadingIcon/trailingIcon, asChild for links
m3: https://m3.material.io/components/buttons/specs
---

# Button

```tsx
<Button>Save</Button>
<Button variant="tonal" leadingIcon={<PlusIcon />}>Add channel</Button>
<Button variant="outlined" size="md" shape="square">Cancel</Button>
<Button asChild variant="text"><Link href="/help">Help</Link></Button>
<Button disabled>Sending…</Button>
```

## Choosing a variant
- `filled`: the single most important action in a view.
- `tonal`: important but secondary (e.g. "Add" next to a list).
- `elevated`: needs separation from a patterned or image background. Rare.
- `outlined`: medium emphasis, alternative to the main action (Cancel, Back).
- `text`: lowest emphasis, inline actions, dialog actions.

One `filled` button per view. Destructive confirmations: `className="bg-error text-on-error"`.

## Sizes (M3 Expressive)
| size | height | label | icon |
|---|---|---|---|
| `xs` | 32 | label-large | 20 |
| `sm` (default) | 40 | label-large | 20 |
| `md` | 56 | title-medium | 24 |
| `lg` | 96 | headline-small | 32 |
| `xl` | 136 | headline-large | 40 |

`lg`/`xl` are for hero actions and touch-first surfaces (kiosks, tablets, Herald Mix override screen).

## Behavior
- Corners tighten while pressed (shape morph) using `motion-fast-spatial`.
- Ripple on press, state layer on hover/focus. Focus ring on keyboard focus.
- `disabled` sets `disabled` on buttons; with `asChild` it sets `aria-disabled` and removes the link from tab order.
- Icons: pass any SVG; the size is set by the button.

## Spec values used
Heights 32/40/56/96/136dp; horizontal padding 12/16/24/48/64dp; square radius 12/12/16/28/28dp; pressed radius 8/8/12/16/16dp; outlined uses `outline-variant`; disabled container on-surface 12%, content 38%.
