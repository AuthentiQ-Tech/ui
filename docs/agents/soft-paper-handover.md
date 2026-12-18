# Soft paper handover

Read [AGENTS.md](../../AGENTS.md), the [review sequence](soft-paper.md), [visual reference](visual-reference.md) and [shared creation guide](../../packages/web/docs/creation.md) first.

**Awaiting approval · pair 18 · SideSheet and BottomSheet**

- Pairs 1–17 are approved through Dialog and CommandPalette. Preserve borderless paper and quarter-speed Ripple.
- Review /ui/components/side-sheet/ and /ui/components/bottom-sheet/ at normal and Quarter speed. Open Guide, choose Failover, dismiss and reopen. Try compact RTL and a long title.
- [Shared sheet](../../packages/web/src/components/sheet.tsx), [study](../../apps/docs/src/SheetStudy.tsx) and [overlay tests](../../apps/docs/e2e/modals.spec.ts). SideSheet caps at 360 px. Neither edge scales. Engines without overlay support get opaque sheets because WebKit painted sharp text through paper.
- Lab 5209d94 ui/src/components/guide/guide-panel.tsx keeps the last topic across dismissal. Studies use sample excerpts. The bottom guide is a proposal.
- Local commits b22a747 and 52b1a00. pnpm check passed (238 unit tests including packed discovery). Full rerun passed 598/598 after an unrelated WebKit calibration timeout. Final modal run passed 26/26 after the RTL copy fix. No blockers or publication.
- Apply feedback first. Only after explicit approval start pair 19, Tabs and NavigationRail. Compare two approved controls at /ui/foundations/paper/#visual-reference before and after editing.

Commit focused changes locally. Rewrite this file in place with current results and status, retain this instruction and commit the handover separately. Show both live docs links and stop for approval.
