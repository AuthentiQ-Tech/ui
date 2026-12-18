# Soft paper handover

**Awaiting approval · Pair 27 · SpectrumAnalyzer and EqEditor**. Last approved pair 26, ChannelStrip and StripBank. Stop for explicit approval before pair 28.

- Review 7d1994c, da0af40, d2f4615 and dfe4aba. See [FrequencyStudy](../../apps/docs/src/FrequencyStudy.tsx), [Lab mapping](herald-mix-lab-mapping.md), [plot tests](../../apps/docs/e2e/frequency.spec.ts) and [gallery](../../packages/web/docs/review/gallery.md).
- Open /ui/components/spectrum-analyzer/ and /ui/components/eq-editor/ on port 4186. Captures outside git at /private/tmp/{spectrum-analyzer,eq-editor}{big,small,grid}27.png.
- Author and independent Chromium review passed both and the locked EQ gallery. At 323→324 px 37→38 columns preserve the last peak. At 320 px adjacent controls kept 44 px between centers. Check per-band values, loss, idle paint and recovery. In emulated touch a +1.7 dB preview cancelled to −4 dB, then committed on release. The following section moved 0 px.
- pnpm check and 158 layout checks passed. Full run passed 1,081 first try and one unrelated WebKit Calibration retry. All pair tests passed first try. Compared local Lab source and simulations. Single-series spectrum and gain-only EQ schematic. Physical touch, live engine and screen readers untested.

After approval, review **pair 28 · DynamicsEditor and DecisionReadout** using the [procedure](soft-paper.md) and [six checks](../../packages/web/docs/review/checklist.md). Open approved images and gallery, trace Lab and request fresh independent review.
Preserve EqEditor’s solid handle over the trace and LevelerReadout’s stable live text. At 320 px push the knee to a limit, reverse a ratio edit and interrupt speech with missing data. Check the final composite at overlap, stale decisions, focus and the next action on recovery.

Commit focused changes locally. Replace this file with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Stop for explicit approval before advancing.
