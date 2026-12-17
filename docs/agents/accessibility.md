# Accessibility

Read this when you choose a role, a keyboard map, or a label for a component.

## Rules

- Name every control. Icon-only buttons require `aria-label`.
- Use the WAI-ARIA pattern for that widget. Radix supplies the behavior when a primitive exists. Custom controls implement the pattern themselves.
- Visible focus uses `focus-ring`. Do not remove it.
- Disabled controls set `data-disabled` and do not respond to click or keyboard.
- Toggle buttons set `aria-pressed` and `data-selected`.
- Value controls follow [value-controls.md](value-controls.md).
- Dialogs trap focus, restore it on close, set `aria-modal="true"`, and close on Escape.
- Contrast must hold at `data-contrast` standard, medium, and high without extra component code.
- Do not convey state by color alone. Meters add a clip latch and a text alternative. Status lamps have a name.

Test every component for render, role, keyboard, disabled, and controlled value. Value controls also test `onLive` and `onCommit`.

## Commands

- `pnpm --filter @authentiq-tech/web test`
- `pnpm test:e2e` for light, dark, and high contrast screenshots.

## Files

- [value-controls.md](value-controls.md)
- [verification.md](verification.md)
