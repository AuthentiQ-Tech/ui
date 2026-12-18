# Soft paper handover

**Awaiting approval · Pair 30 · Transport and RecordControls**. Last approved pair 29, BusSection and MonitorControls. Stop for explicit approval before pair 31.

- Review [Transport](http://127.0.0.1:4192/ui/components/transport/) and [RecordControls](http://127.0.0.1:4192/ui/components/record-controls/) on index-Dma5mV09.js. Captures in /private/tmp/{transport,record-controls}-{review30,small30,settings30}.png.
- 4a8f5f0 separates commands from toggles and groups file cues. aa9a6c8 covers [Lab 5209d94](herald-mix-lab-mapping.md), [playback studies](../../apps/docs/src/PlaybackStudy.tsx) and [regression tests](../../apps/docs/e2e/playback.spec.ts). 632fce8 adds [return and remote settings checks](../../packages/web/docs/review/layout.md#check-both-directions) for all components and artwork.
- Author and independent Chromium reviews passed after fixing offscreen switch results at 320×300. Focus stays on the switch. Rejected stop and interrupted requests preserve the confirmed take. File controls wrap 3+3 → 6 at 412 px or 392 compact with 3 px focus clearance. Standalone at 144–300 px, state changes moved the next action 0 px.
- pnpm check, 185 layout checks and 16 playback checks passed. Full suite 1,183 of 1,184 passed. WebKit CommandPalette backdrop timed out twice under load and passed three isolated reruns. 48-strip medians 0.4 and 0 ms.
- Simulated clock and recorder. Live engine, physical touch and screen readers untested. WebKit uses explicit focus before Space for the recording test.

After approval review **pair 31 · Timeline and Markers** using the [procedure](soft-paper.md) and [six checks](../../packages/web/docs/review/checklist.md). Open approved images and gallery, trace Lab and request fresh independent review.
Preserve Transport’s bounded file seeks and ListItem’s readable trailing time beside a long name. At 320×300 switch from file to live input while a late marker has focus. Check that seeking is blocked and the next action remains reachable, then restore file playback.

Commit focused changes locally. Replace this file with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Stop for explicit approval before advancing.
