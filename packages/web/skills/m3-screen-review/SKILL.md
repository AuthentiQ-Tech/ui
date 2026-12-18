---
name: m3-screen-review
description: Use before declaring any UI screen or component done in a project that uses @authentiq-tech/web. Reviews the screen against M3 Expressive and AuthentiQ rules, fixes violations, and verifies in a browser.
---

# Review a screen against M3

Use the [mandatory checklist](../../docs/review/checklist.md) from [creation.md](../../docs/creation.md) for every request. Run the layout test and get an independent verdict. Mark missing review as pending. Open the approved images before editing. Compare the main task and recovery path with two live screens or component examples. Inspect the final screen again after fixes. Show screenshots or report the visual review as incomplete. Use the installed docs root in AGENTS.md if opening this skill through a symlink.

Work through every check. Fix what fails, then report what you verified and what you could not.

## Structure
- Give the main task clear priority. Passive views can omit actions.
- Surfaces layered by tone: page `bg-surface`, cards `bg-surface-container-low`, no shadows on static cards.
- Max three type roles per card; page title uses a headline role; numbers use `tabular-nums`.
- Spacing on the 4px grid via gap/padding utilities; consistent gaps between sibling groups (8/12/16/24).

## Tokens
- No raw colors, hex, Tailwind palette names, arbitrary values, or `dark:` color overrides. `pnpm lint` must pass with `@authentiq-tech/eslint-plugin`.
- Fills always paired with their `on-*` content color.
- Status uses success/warning/error roles plus an icon or text.

## States
For each interactive element and data area: hover, keyboard focus (visible ring), pressed, disabled, loading (skeleton shaped like the content), empty (explains the condition and any available next step), error (human message + retry).

## Accessibility
- Every control reachable by Tab in a logical order; icon-only buttons have `aria-label`.
- Contrast: run the screen in `data-contrast="high"` and confirm nothing breaks.
- Targets at least 24×24px (measure the actual hit area on touch-first screens and check the component spec).
- `prefers-reduced-motion`: nothing essential depends on animation.

## Verify in a browser
1. Open the route. Check light and dark (`data-mode`), and widths 320, 360, 768, 1280.
2. Tab through the page once.
3. Console has no errors or hydration warnings.
4. Compare with the Figma frame if one was given.

## Report
Show the final screen, the observed comparison, the stress case, fixes, checks and any remaining gaps.
