# Soft paper handover

**Awaiting approval · Pair 29 · BusSection and MonitorControls**. Last approved pair 28, DynamicsEditor and DecisionReadout. Stop for explicit approval before pair 30.

- Review [BusSection](http://127.0.0.1:4189/ui/components/bus-section/) and [MonitorControls](http://127.0.0.1:4189/ui/components/monitor-controls/). See [Lab mapping](herald-mix-lab-mapping.md), [broadcast tests](../../apps/docs/e2e/broadcast.spec.ts) and [output tests](../../apps/docs/e2e/outputs.spec.ts). Local captures in /private/tmp/report-wide29.png, monitor-controls-wide-review29.png and pair29-edges.png.
- 22a278e separates sample peaks from Lab 5209d94 broadcast frames, latency and history. a390c2c previews commit-only monitor drafts. 48840f0 covers both hosts. 7212e87 applies [host and edge checks](../../packages/web/docs/review/layout.md#verify-each-host) to all product work.
- Author and independent Chromium reviews passed. Stream loss kept history, delay and Radio. Isolated samples stayed visible at both limits. Following control moved 0 px at 208 and 607–609 px. At 320×300 Escape discarded the card draft. Calibrate joins the row at 379 px or 371 compact. Compact focus clears the next action by 3 px.
- Examples simulate engine frames, latency, mute and calibration. Live integration, physical touch and screen readers untested.
- pnpm check, 177 layout checks and 1,152 Chromium and WebKit tests passed. 48-strip medians were 0.4 and 1 ms.

After approval review **pair 30 · Transport and RecordControls** using the [procedure](soft-paper.md) and [six checks](../../packages/web/docs/review/checklist.md). Open approved images and gallery, trace Lab and request fresh independent review.
Preserve TopAppBar’s fixed Play/Pause target through reversals and MonitorControls’ visible confirmation beside the focused control. At 320×300 interrupt playback with a rejected recording request. Check focus, the confirmed recording state and the next action through retry and stop.

Commit focused changes locally. Replace this file with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Stop for explicit approval before advancing.
