# Soft paper handover

Read this when continuing the sweep. Start with [AGENTS.md](../../AGENTS.md), the [review sequence](soft-paper.md), [visual reference](visual-reference.md) and [shared creation guide](../../packages/web/docs/creation.md).

**Awaiting approval · pair 14 · EmptyState and FileDrop**

- Pairs 1–13 through List and DataTable are approved. Keep paper borderless and Ripple at quarter speed.
- Review `/ui/components/empty-state/` and `/ui/components/file-drop/` in [IntakeStudy](../../apps/docs/src/IntakeStudy.tsx). Preserve passive panels, keyboard access and drag feedback across child boundaries.
- Lab `5209d94` under `ui/src/components/` uses `inspector/channel-page.tsx` and `monitor/calibrate-panel.tsx`. The local calibration preview keeps manual input, uses the first desktop path and snapshots the trimmed path on Measure. No engine calls.
- Compare two approved controls at `/ui/foundations/paper/#visual-reference` before and after edits. Register pairs in [studyCatalog](../../apps/docs/src/studyCatalog.ts). Test an actual failure path as in [intake](../../apps/docs/e2e/intake.spec.ts).
- Review commits `c422328`, `00a5fd1`, `b8108e6`, `cf77aa9`. Passed `pnpm check` (225 unit tests), `pnpm test:e2e` (474 browser tests) and packed product init. No blockers. No publication.
- Apply feedback to pair 14 first. Only after explicit approval start pair 15, [Banner](../../packages/web/src/components/banner.tsx) and [Snackbar](../../packages/web/src/components/snackbar.tsx).

Commit focused changes locally. Rewrite this file in place with current results and status, retain this instruction and commit the handover separately. Show both live docs links and stop for approval.
