# Soft paper handover

**Awaiting approval · Pair 26 · ChannelStrip and StripBank**. Last approved pair 25, ParameterRow and TransportToggles. Wait for explicit approval before pair 27.

- Review f7f7757 with [BankStudy](../../apps/docs/src/BankStudy.tsx), [Lab mapping](herald-mix-lab-mapping.md) and [layout checks](../../apps/docs/e2e/layout.spec.ts).
- Open /ui/components/channel-strip/ and /ui/components/strip-bank/ on port 4174. Captures outside git at /private/tmp/{channel-strip,strip-bank}{,sm,loss}26.png.
- Author and independent Chromium review passed both. At 320 px, arrow from Lectern to the long name with levels changing. Focus ring clears the edge by 3 px. Mute reversal kept Solo and following actions still at 320, 399 and 400 px. Simulated states wrap from two to three columns at 400. Both clip caps measure 5 px through loss until reset.
- pnpm check and 149 layout checks passed. Full browser run passed 1,046 first try. Scoped the old Pan test to the live strip. That test and WebKit calibration passed on serial retry. Six focused tests passed in both engines combined. 48-strip median 0.5 ms Chromium and 1 ms WebKit. Lab 5209d94 local simulation only. No device touch, live engine or screen reader checks. No blockers.

After approval, review **pair 27 · SpectrumAnalyzer and EqEditor** with the [procedure](soft-paper.md) and [six checks](../../packages/web/docs/review/checklist.md). Open approved frames and gallery, trace Lab and request a fresh read-only review.
Preserve LevelMeter’s immediate, bounded fill and Pan’s clearance around the focused handle. At 320 px, resize with adjacent low-frequency bands, reverse gain near a limit and drop the bin stream. Check clipping, stale bars, focus and the following action on recovery.

Commit focused changes locally. Replace this file with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Stop for explicit approval before advancing.
