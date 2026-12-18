# Soft paper handover

Read this when continuing the sweep. Start with [AGENTS.md](../../AGENTS.md), the [review sequence](soft-paper.md), [visual reference](visual-reference.md) and [shared creation guide](../../packages/web/docs/creation.md).

**Awaiting approval · pair 16 · Progress and LoadingIndicator**

- Pairs 1–15 through Banner and Snackbar are approved. Keep paper borderless and Ripple at quarter speed.
- Review [WaitStudy](../../apps/docs/src/WaitStudy.tsx) at `/ui/components/progress/` and `/ui/components/loading-indicator/`. Measured wave tips remain fixed and round while crests travel. Preserve the first reading, mirrored stop and spinner phase. See [browser tests](../../apps/docs/e2e/waits.spec.ts).
- Lab 5209d94 under `ui/src/components/` uses `timeline/timeline-panel.tsx` and `evaluate/evaluate-panel.tsx`. Model independent fractions and separate ABX requests from replies. The studies are local. Lab shows text.
- Local review commits `7520852`, `5eb8e72`, `a435ecd`, `5250c81`, `e970430`. Passed pnpm check (233 unit tests), pnpm test:e2e (540 browser tests without retries) and packed product init. No blockers or publication.
- Apply feedback to pair 16 first. Only after explicit approval start pair 17, [Dialog](../../packages/web/src/components/dialog.tsx) and [CommandPalette](../../packages/web/src/components/command-palette.tsx). Compare two approved controls at `/ui/foundations/paper/#visual-reference` before and after editing. Check focus return and interrupted dismissal.

Commit focused changes locally. Rewrite this file in place with current results and status, retain this instruction and commit the handover separately. Show both live docs links and stop for approval.
