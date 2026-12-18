# Soft paper handover

Follow [AGENTS.md](../../AGENTS.md) and the [review guide and sequence](soft-paper.md).

**Awaiting approval · pair 12 · Slider and Stepper**

- Borderless paper and pairs 1–11 through Select and Combobox are approved. Keep Ripple at quarter speed.
- Review [Slider](../../packages/web/src/components/slider.tsx) and [Stepper](../../packages/web/src/components/stepper.tsx) in [ProgressionStudy](../../apps/docs/src/ProgressionStudy.tsx). Direct routes are `/ui/components/slider/` and `/ui/components/stepper/`.
- Each range limit has its own keyboard target and stops at the other limit. Pointer cancellation commits. Stepper skips disabled destinations. Lab mappings use revision `5209d94` and local simulations.
- Local commits `36f7b64` and `99d756f`. Passed `pnpm check` (216 unit tests) and `pnpm test:e2e` (398 Chromium and WebKit tests). Both live pages inspected. No known blockers.
- Address feedback here first. Only on explicit approval start pair 13, [List including ListItem](../../packages/web/src/components/list.tsx) and [DataTable](../../packages/web/src/components/data-table.tsx).

Commit work locally in focused commits. Rewrite this file in place with current results and status, retain this instruction and commit the handover separately. Show both live docs links and stop for approval.
