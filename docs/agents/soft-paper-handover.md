# Soft paper handover

Read [AGENTS.md](../../AGENTS.md), [review sequence](soft-paper.md), [visual reference](visual-reference.md) and [shared creation guide](../../packages/web/docs/creation.md).

**Awaiting approval · pair 16 · Progress and LoadingIndicator**

- Pair 15, Banner and Snackbar, is approved. Keep paper borderless and Ripple at quarter speed.
- Review [WaitStudy](../../apps/docs/src/WaitStudy.tsx) at `/ui/components/progress/` and `/ui/components/loading-indicator/`. Keep values immediate and the 4 px gaps visible through reversals. Only the arc rotates inside LoadingIndicator.
- Lab 5209d94 under `ui/src` uses `components/timeline/timeline-panel.tsx` and `components/evaluate/evaluate-panel.tsx`. The studies simulate independent fractions and ABX replies locally. Lab still uses text. Its installed catalog is missing. Workspace CLI discovery passed.
- Local commits `e6f28d3` and `d951a51`. pnpm check passed (232 tests). All eight [pair browser tests](../../apps/docs/e2e/waits.spec.ts) passed. Full suite had one unrelated WebKit calibration failure in intake.spec.ts:96. It passed in isolation. pnpm test:e2e --retries=2 exited 0 with 527 passed and one flaky. No pair blockers or publication.
- Apply feedback to pair 16 first. Only after explicit approval start pair 17, [Dialog](../../packages/web/src/components/dialog.tsx) and [CommandPalette](../../packages/web/src/components/command-palette.tsx).
- Compare two approved controls at `/ui/foundations/paper/#visual-reference` before and after editing. Check focus return and interrupted dismissal.

Commit focused changes locally. Rewrite this file in place with current results and status, retain this instruction and commit the handover separately. Show both live docs links and stop for approval.
