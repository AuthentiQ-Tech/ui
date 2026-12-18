# Soft paper handover

Read [AGENTS.md](../../AGENTS.md), the [review sequence](soft-paper.md), [visual reference](visual-reference.md) and [shared creation guide](../../packages/web/docs/creation.md) first.

**Awaiting approval · pair 20 · TopAppBar and SceneBar**

- Pairs 1–19 are approved. Keep paper borderless and Ripple at quarter speed.
- Review /ui/components/top-app-bar/ and /ui/components/scene-bar/. Try Quarter speed, reverse Replay scroll or Replay selection, then try long labels in compact RTL at 320 px. See [BarStudy](../../apps/docs/src/BarStudy.tsx) and [browser coverage](../../apps/docs/e2e/bars.spec.ts).
- [TopAppBar](../../packages/web/src/components/top-app-bar.tsx) wraps actions over opaque scroll content. [SceneBar](../../packages/web/src/components/scene-bar.tsx) uses grouped pressed buttons in place of tabs. Lab 5209d94 confirms recall through session state. Reject and Store preserve selection. See [mapping](herald-mix-lab-mapping.md). Local simulation only.
- Review c0f58e0 and 4db8f21. pnpm check passed 243 tests and catalog discovery. pnpm test:e2e passed 661 of 662 on the first run. WebKit FileDrop calibration kept the manual path. Serial rerun passed all 16 bars and intake checks. No pair blockers or publication.
- Apply feedback first. Only after explicit approval start pair 21, LevelMeter and GainReductionMeter. Compare two approved controls at /ui/foundations/paper/#visual-reference before and after editing.

Commit focused changes locally. Rewrite this file in place with current results and status, retain this instruction and commit the handover separately. Show both live docs links and stop for approval.
