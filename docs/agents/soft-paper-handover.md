# Soft paper handover

**Awaiting approval · Pair 27 · SpectrumAnalyzer and EqEditor**. Last approved pair 26, ChannelStrip and StripBank. Stop for explicit approval before pair 28.

- Review 8b30505, [FrequencyStudy](../../apps/docs/src/FrequencyStudy.tsx), [Lab mapping](herald-mix-lab-mapping.md) and [layout checks](../../apps/docs/e2e/layout.spec.ts).
- On port 4187 open /ui/components/spectrum-analyzer/ and /ui/components/eq-editor/. Captures outside git at /private/tmp/{spectrum-analyzer,eq-editor}{1280,320,tight}.png.
- Author and independent Chromium review passed both. At 320 × 740, drop and restore kept focus. The last bin survived grouping. Across 323→324 px the plot went from 37 to 38 bars with a fixed action. At 60 and 62 Hz the targets stayed 44 px apart. After resize containment fix independent review repeated 1280→320→1024→320 at both limits, 7 px ring clearance. Touch emulation restored −4 dB on cancellation.
- pnpm check, 153 layout checks and 20 repeated EQ checks passed. pnpm test:e2e --retries=1 passed with 1071 first try and one WebKit strip gain retry. Earlier WebKit CommandPalette timeout passed in isolation and on final run. 48-strip medians 0.5 ms Chromium and 1 ms WebKit.
- Lab 5209d94 source and local simulations only. Single-series spectrum and gain-only schematic. Live engine, physical touch and screen readers untested.

After approval, review **pair 28 · DynamicsEditor and DecisionReadout** using the [procedure](soft-paper.md) and [six checks](../../packages/web/docs/review/checklist.md). Open approved images and gallery, trace Lab and request fresh independent review.
Preserve EqEditor’s handle clearance and LevelerReadout’s stable live text. At 320 px push the knee to a limit, reverse a ratio edit and interrupt speech with missing data. Check focus, stale decisions and the next action on recovery.

Commit focused changes locally. Replace this file with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Stop for explicit approval before advancing.
