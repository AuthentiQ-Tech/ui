# Soft paper handover

**Awaiting approval · pair 21 · LevelMeter and GainReductionMeter**. Pairs 1–20 approved. Stop for explicit approval. Apply feedback here or advance exactly once after approval.

- Local commit `90bb40c`. Review /ui/components/level-meter/ and /ui/components/gain-reduction-meter/ in the built preview. See [MeterStudy](../../apps/docs/src/MeterStudy.tsx), [browser checks](../../apps/docs/e2e/meters.spec.ts), [shared painter](../../packages/web/src/components/level-meter.tsx) and [Lab mapping](herald-mix-lab-mapping.md).
- Inspected approved frames, live Slider and Progress, both orientations, narrow dark high contrast and reduced motion. Replay clip on 03. The held line clears after 1500 ms, the half-cap waits for reset and GR releases separately. Verified painted boundaries after resizing. The study simulates Lab 5209d94 locally. Product selection stays with the host.
- pnpm check passed. Final pnpm test:e2e --retries=1 passed all 712 without retries after an earlier unrelated WebKit CommandPalette timeout. 48-strip median paint 0.2 ms Chromium and 0 ms WebKit as reported. No blockers. No publication.

After approval only, pair 22 is LoudnessMeter and LevelerReadout. Read [procedure](soft-paper.md), [creation](../../packages/web/docs/creation.md) and [real-time](realtime.md). Open the [four approved frames](visual-reference.md#approved-frames) before editing. Keep borderless paper and quarter-speed Ripple.
Compare live LevelMeter for stable scale alignment and GainReductionMeter for sign versus painted magnitude. Trace the current Lab bus and leveler consumers. Try a missing bus frame while leveler gain crosses zero. Check for false 0 LUFS, duplicated history or an inverted sign. Inspect actual pixels and verify the 48-strip budget in both engines.

Commit focused changes locally. Rewrite this file in place with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Use **resume** if rendered review is incomplete. Otherwise stop for explicit approval before advancing.
