# Soft paper handover

Read [AGENTS.md](../../AGENTS.md), the [review sequence](soft-paper.md), [visual reference](visual-reference.md) and [shared creation guide](../../packages/web/docs/creation.md) first.

**Awaiting approval · pair 17 · Dialog and CommandPalette**

- Pairs 1–16 are approved. Preserve borderless paper and quarter-speed Ripple.
- Review /ui/components/dialog/ and /ui/components/command-palette/ at normal and Quarter speed. Compare the stationary scrim with the moving panel on entry and exit. Use [browser tests](../../apps/docs/e2e/modals.spec.ts) and [overlay checks](visual-reference.md#review-both-layers-of-an-overlay).
- Native close returns focus immediately with discrete overlay support. Other engines keep the inert panel until the fade finishes. WebKit reported blur but painted sharp text, so engines without overlay support use denser paper.
- Lab 5209d94 under ui/src/components/ uses shell/settings-panel.tsx, shell/command-palette.tsx and mix-console.tsx. The studies simulate one setting and report IDs locally. Lab uses a side panel for Settings and substring search for commands.
- Review commits 6abb2b4, 1b51301 and 8eac5cf. pnpm check passed (236 unit tests), plus packed product discovery. All 14 modal browser checks passed. Full suite passed 569/570, then the unrelated WebKit calibration timeout passed on its own. Nothing published.
- Apply feedback first. Only after explicit approval start pair 18, SideSheet and BottomSheet. Compare two approved controls at /ui/foundations/paper/#visual-reference before and after editing.

Commit focused changes locally. Rewrite this file in place with current results and status, retain this instruction and commit the handover separately. Show both live docs links and stop for approval.
