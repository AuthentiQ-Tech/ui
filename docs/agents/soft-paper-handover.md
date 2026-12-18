# Soft paper handover

Read this when starting or closing a sweep session. Follow [AGENTS.md](../../AGENTS.md), the [review sequence](soft-paper.md) and the [visual reference](visual-reference.md).

**Awaiting approval · pair 12 · revised Slider and Stepper**

- Borderless paper and pairs 1–11 through Select and Combobox are approved. Keep Ripple at quarter speed.
- Before editing and before review, inspect two approved controls at `/ui/foundations/paper/#visual-reference`. Compare geometry, feedback and reversals. Use [ProgressionStudy](../../apps/docs/src/ProgressionStudy.tsx) and [PickerStudy](../../apps/docs/src/PickerStudy.tsx) for the galleries and motion examples.
- Review `/ui/components/slider/` and `/ui/components/stepper/`. Preserve Slider cap insets, transparent gaps and direct travel. Keep Stepper feedback on the disc and transitions reversible. Lab revision `5209d94` checked against the local simulations.
- Local commits `e23b039`, `cb7766d` and `ac6a290`. Passed `pnpm check` (218 unit tests) and `pnpm test:e2e` (404 Chromium and WebKit tests). Live pages inspected. No known blockers.
- Apply feedback to pair 12 first. Only after explicit approval start pair 13, [List including ListItem](../../packages/web/src/components/list.tsx) and [DataTable](../../packages/web/src/components/data-table.tsx).

Commit work locally in focused commits. Rewrite this file in place with current results and status, retain this instruction and commit the handover separately. Show both live docs links and stop for approval.
