# Soft paper handover

**Awaiting approval · Pair 26 · ChannelStrip and StripBank**. Last approved pair 25, ParameterRow and TransportToggles. Stop for explicit approval before pair 27.

- Review da1c243, 5698b78 and 78775e4. See [BankStudy](../../apps/docs/src/BankStudy.tsx), [Lab mapping](herald-mix-lab-mapping.md), [layout checks](../../apps/docs/e2e/layout.spec.ts) and [gallery](../../packages/web/docs/review/gallery.md).
- Open /ui/components/channel-strip/ and /ui/components/strip-bank/ on port 4186. Captures outside git at /private/tmp/{channel-strip,strip-bank}{big,small,clip,grid}26.png.
- Author and independent Chromium review passed. 320 × 740 compact touch, Clip input 3 reveals Choir before focus moves. Pulpit remains current until name activation. Check focus ring to cap clearance (3 px), loss, reset and recall. Unit edge held through −24, 0 and +24 dB. At fixed settings no height jump across 399 and 400 px.
- pnpm check, 151 layout checks and all 1,052 browser tests passed first try on the final build. Median paint for 48 strips was 0.5 ms Chromium and 1 ms WebKit. Emulated touch cancellation restored −6 dB with no commit. Compared Lab source and local simulations. Live engine, physical touch and screen readers untested.

After approval, review **pair 27 · SpectrumAnalyzer and EqEditor** with the [procedure](soft-paper.md) and [six checks](../../packages/web/docs/review/checklist.md). Open approved frames and gallery, trace Lab and request a fresh read-only review.
Preserve LevelMeter’s immediate bounded paint and Pan’s clearance at focus. At 320 px, resize with adjacent low-frequency bands, reverse gain near a limit and drop the bin stream. Verify the affected band is visible before targeting it. Check clipping, stale bars, focus and the next action on recovery.

Commit focused changes locally. Replace this file with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Stop for explicit approval before advancing.
