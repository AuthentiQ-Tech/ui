# Soft paper handover

**Awaiting approval · Pair 24 · Pan and ValueScrubField**. Last approved pair 23, Fader and Knob. Stop for explicit approval before starting pair 25.

- Local commits b7d42a8, 299478a and 5b8a65e. See [BalanceStudy](../../apps/docs/src/BalanceStudy.tsx), [Lab mappings](herald-mix-lab-mapping.md), [value controls](value-controls.md) and [gesture checks](../../apps/docs/e2e/balance.spec.ts).
- Review /ui/components/pan/ and /ui/components/value-scrub-field/ with /ui/components/channel-strip/ and /ui/components/parameter-row/. Local captures outside git in /tmp/pair24-{pan,value-scrub-field}.png and matching -tight.png files.
- Author and independent Chromium review passed both at 1×. Long labels wrap near 426 px. At 320 px Home → End → ArrowLeft kept Solo at y=828 and Recall gate at y=320. Handle and number double-click reset once. Escape restores without committing. Checked reverse recall, Shift release, fallback, disabled, compact, dark, high contrast and reduced motion. Physical touch and screen readers untested.
- pnpm check and 128 review:layout checks passed. Full pnpm test:e2e --retries=1 exited 0 with 980 first-pass and two WebKit retries (Calibration drop and CommandPalette backdrop). Both retries passed. No pair blockers.

After approval, review **pair 25 · ParameterRow and TransportToggles** with the [procedure](soft-paper.md) and [six checks](../../packages/web/docs/review/checklist.md). Open the approved frames and gallery. Trace Lab and request fresh read-only review.
Keep ValueScrubField’s reserved signed reading and IconButton’s centered glyph within a fixed target. At 320 px change −60 to 0 beside a long parameter name, then toggle mute with Solo focused. Watch for a shifting row, clipped ring or stale pressed state.

Commit focused changes locally. Replace this file with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Stop for explicit approval before advancing.
