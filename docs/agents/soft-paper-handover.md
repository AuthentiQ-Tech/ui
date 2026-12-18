# Soft paper handover

**Awaiting approval · Pair 27 · SpectrumAnalyzer and EqEditor**. Last approved pair 26, ChannelStrip and StripBank. Stop for explicit approval before pair 28.

- Review 09a72de and 2a17e42 after 9d79c14. Open /ui/components/eq-editor/ and /ui/components/spectrum-analyzer/ on port 4186. See [study](../../apps/docs/src/FrequencyStudy.tsx), [Lab mapping](herald-mix-lab-mapping.md) and [browser checks](../../apps/docs/e2e/frequency.spec.ts). Captures outside git at /private/tmp/{eq-editor,spectrum-analyzer}{big,small,grid}pro.png and /private/tmp/eq-dark-plot.png.
- EqEditor now models a 48 kHz cascade. Six samples match Lab 5209d94. Use onEditLive for frequency, gain and Q. The host owns history, bypass, add/remove and the three-band limit. Keep true positions and numbered selectors at overlap.
- Author and independent Chromium review passed. At 320 px re-grabbing the high-pass square restored 215→80 Hz without touching Body. Selecting Body then isolated its edit. Invert gains held y=673. Presence fits. Standalone tested at 208 px. Emulated touch cancelled 778 Hz / +1.2 dB to 320 Hz / −4 dB, then committed on release. SpectrumAnalyzer retains its prior independent pass.
- pnpm check and 160 layout checks passed. Full Chromium and WebKit suite passed 1,085 first try, plus one unrelated WebKit command palette retry. Local simulation only. Physical touch, live engine and screen readers untested.

After approval, review **pair 28 · DynamicsEditor and DecisionReadout** using the [procedure](soft-paper.md) and [six checks](../../packages/web/docs/review/checklist.md). Open approved images and gallery, trace Lab and request fresh independent review.
Preserve EqEditor’s solid handle over the trace and LevelerReadout’s stable live text. At 320 px push the knee to a limit, reverse a ratio edit and interrupt speech with missing data. Check the final composite at overlap, stale decisions, focus and the next action on recovery.

Commit focused changes locally. Replace this file with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Stop for explicit approval before advancing.
