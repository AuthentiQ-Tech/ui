# Soft paper handover

Read [AGENTS.md](../../AGENTS.md), the [review sequence](soft-paper.md) and the [visual reference](visual-reference.md) before starting.

**Awaiting approval · pair 14 · EmptyState and FileDrop**

- Borderless paper and pairs 1–13 through List and DataTable are approved. Keep Ripple at quarter speed.
- Compare two approved controls at `/ui/foundations/paper/#visual-reference` before editing and again before review. Check keyboard focus, geometry and interrupted motion.
- Review `/ui/components/empty-state/` and `/ui/components/file-drop/`. See [IntakeStudy](../../apps/docs/src/IntakeStudy.tsx) and [browser coverage](../../apps/docs/e2e/intake.spec.ts). Keep the panel passive and the file input native.
- Lab `5209d94` under `ui/src/components/` uses `inspector/channel-page.tsx` and `monitor/calibrate-panel.tsx`. The demo shows the first filename only. Desktop calibration needs a path.
- Local commits `1c8a206` and `f85935b`. Passed `pnpm check` (224 unit tests) and `pnpm test:e2e` (440 browser tests). No known blockers.
- Apply feedback to pair 14 first. Only after explicit approval start pair 15, [Banner](../../packages/web/src/components/banner.tsx) and [Snackbar](../../packages/web/src/components/snackbar.tsx).

Commit focused changes locally. Rewrite this file in place with current results and status, retain this instruction and commit the handover separately. Show both live docs links and stop for approval.
