# Soft paper handover

**Awaiting approval · Pair 31 · Timeline and Markers**. Last approved pair 30, Transport and RecordControls. Stop for explicit approval before pair 32.

- Review [Timeline](http://127.0.0.1:4193/ui/components/timeline/) and [Markers](http://127.0.0.1:4193/ui/components/markers/) on index-moTuFdzV.js. Captures in /private/tmp/{timeline,markers}{,locked,darkstandard,lighthigh,states}31.png.
- ff61108 adds full clip targets, signal positions, timestamps and shared cue locks. 889c066 covers [Lab 5209d94](herald-mix-lab-mapping.md), [cue studies](../../apps/docs/src/CueStudy.tsx) and [browser tests](../../apps/docs/e2e/cues.spec.ts).
- Author and independent reviews passed both after fixing offscreen lock feedback and extra marker lines. At 320×300 press L on a focused cue. Space stays blocked at 0:07. L then jump to 0:16 and replay at zero. Next switch moved 0 px. Compact marker at 391→392 px stays two lines and shrinks 72→56 px.
- pnpm check, 189 layout and 8 cue checks passed. Final full run 1,207/1,208 passed. WebKit strip gain preview timed out and passed three isolated reruns. Earlier calibration and four foundations failures cleared. 48-strip medians 0.5 and 1 ms.
- Simulated synchronous file seeks. No delayed reply or failed return in this path. Live engine, physical touch and screen readers untested.

After approval review **pair 32 · RoutingMatrix and integrated console** using the [procedure](soft-paper.md) and [six checks](../../packages/web/docs/review/checklist.md). Open approved images and gallery, trace Lab, check inventory for additions and request fresh independent review.
Preserve Checkbox’s full label target and StripBank’s stable channel identity during scroll. At 320×300 focus the farthest destination, change a route and interrupt the connection during recall. Check the restored route, channel label and next command.

Commit focused changes locally. Replace this file with status, evidence, blockers and a short next-pair brief if needed. Retain this instruction and commit the handover separately. Stop for explicit approval before advancing.
