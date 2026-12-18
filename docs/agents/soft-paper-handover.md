# Soft paper handover

**Awaiting approval · Pair 30 · Transport and RecordControls**. Last approved pair 29, BusSection and MonitorControls. Stop for explicit approval before pair 31.

- Review [Transport](http://127.0.0.1:4192/ui/components/transport/) and [RecordControls](http://127.0.0.1:4192/ui/components/record-controls/). Local captures in /private/tmp/transport680.png, record-controls680.png, transport320.png and record-controls320.png.
- c69b34d keeps glyphs mounted and ink legible during reversal. 42a4f5d adds [studies](../../apps/docs/src/PlaybackStudy.tsx), [browser tests](../../apps/docs/e2e/playback.spec.ts) and [Lab 5209d94 mapping](herald-mix-lab-mapping.md).
- Author and independent Chromium reviews passed both on index-BDYLTe2g.js. Six actions fit at 412 px or 392 compact. At 320×300 rejection, retry and stop kept playback active, focus on Record and the next switch stationary. Compact focus left 3 px clear.
- pnpm check, 180 layout checks and 1,174 Chromium and WebKit tests passed. 48-strip medians were 0.4 and 0 ms respectively.
- No blockers. Simulated replies and file cues. Short screens can require scrolling back from simulation settings. WebKit used direct focus before Space. Live engine, physical touch and screen readers untested.

After approval review **pair 31 · Timeline and Markers** using the [procedure](soft-paper.md) and [six checks](../../packages/web/docs/review/checklist.md). Open approved images and gallery, trace Lab and request fresh independent review.
Preserve Transport’s bounded file seeks and ListItem’s readable trailing time beside a long name. At 320×300 switch from file to live input while a late marker has focus. Check that seeking is blocked and the next action remains reachable, then restore file playback.

Commit focused changes locally. Replace this file with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Stop for explicit approval before advancing.
