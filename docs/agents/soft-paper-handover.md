# Soft paper handover

**Awaiting approval · pair 22 · LoudnessMeter and LevelerReadout**. Pair 21 approved. Stop for explicit approval. Apply feedback here or advance exactly once after approval.

- Local commit `2a4bc33`. Open /ui/components/loudness-meter/ and /ui/components/leveler-readout/. See [study](../../apps/docs/src/ReadingStudy.tsx), [pixel checks](../../apps/docs/e2e/meters.spec.ts) and [Lab mapping](herald-mix-lab-mapping.md).
- Half paints −30 LUFS and preserves zero averages. Replay dropout clears stream while vocal gain crosses zero to +1.5 dB. Radio stays steady. Checked 1× and 320 px compact dark high contrast with wrapping labels. Lab 5209d94 simulated locally.
- pnpm test:e2e passed 740 tests. After the signal-to-static fix, pnpm check and 20 focused browser tests passed. Final 48-strip median paint was 0.3 ms Chromium and 1 ms WebKit. No blockers or publication.

After approval only, pair 23 is Fader and Knob. Read [procedure](soft-paper.md), [creation](../../packages/web/docs/creation.md) and [value controls](value-controls.md). Open the [four approved frames](visual-reference.md#approved-frames) before editing. Keep borderless paper and quarter-speed Ripple.
Compare live Slider for thumb travel at both limits and LevelerReadout for signed alignment around zero. Trace the Lab preview and commit paths. Interrupt a Shift-drag with Escape before pointer release. Check for a stale preview or a second commit.

Commit focused changes locally. Rewrite this file in place with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Use **resume** if rendered review is incomplete. Otherwise stop for explicit approval before advancing.
