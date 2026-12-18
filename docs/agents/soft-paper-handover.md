# Soft paper handover

Read [AGENTS.md](../../AGENTS.md), the [review sequence](soft-paper.md), [visual reference](visual-reference.md) and [shared creation guide](../../packages/web/docs/creation.md) first.

**Awaiting approval · pair 18 · SideSheet and BottomSheet**

- Pairs 1–17 are approved. Keep paper borderless and Ripple at quarter speed.
- Review /ui/components/side-sheet/ and /ui/components/bottom-sheet/. Try Full article with Compact, Long title and RTL. Press End inside the article. Close and topic buttons stay put. Change topics, dismiss, then reopen. Check both fades at Quarter speed.
- [Sheet](../../packages/web/src/components/sheet.tsx) uses slow-effects for travel and fade to avoid edge overshoot. Check the [study](../../apps/docs/src/SheetStudy.tsx), [browser tests](../../apps/docs/e2e/modals.spec.ts) and [scroll review](visual-reference.md#check-the-scroll-boundary).
- Lab 5209d94 ui/src/components/guide/guide-panel.tsx keeps the selected topic across dismissal and scrolls the article independently. The 360 px side sheet uses sample copy. The mobile bottom guide remains a proposal.
- Review commits 08c70e4, 69aad0e, b192ce6 and 983713f. All 602 browser checks passed. After moving row sizing to CSS for lint, pnpm check (238 unit tests) and all 30 modal checks passed. Packed web discovery verified all six skill links and 63 component paths. No publication.
- Apply feedback first. Only after explicit approval start pair 19, Tabs and NavigationRail. Compare two approved controls at /ui/foundations/paper/#visual-reference before and after editing.

Commit focused changes locally. Rewrite this file in place with current results and status, retain this instruction and commit the handover separately. Show both live docs links and stop for approval.
