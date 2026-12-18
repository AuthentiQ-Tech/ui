# Soft paper handover

**Awaiting approval · Pair 29 · BusSection and MonitorControls**. Last approved pair 28, DynamicsEditor and DecisionReadout. Stop for explicit approval before pair 30.

- Review 8074701 at [BusSection](http://127.0.0.1:4189/ui/components/bus-section/) and [MonitorControls](http://127.0.0.1:4189/ui/components/monitor-controls/). See [OutputStudy](../../apps/docs/src/OutputStudy.tsx), [browser checks](../../apps/docs/e2e/outputs.spec.ts) and [Lab mapping](herald-mix-lab-mapping.md). Captures in /private/tmp/{bus-section,monitor-controls}{680,320}-29.png and /private/tmp/sav29after.png.
- Both passed author and independent Chromium review including the updated build. At 320×300 Radio → Tab → End keeps the saved value at y=276–292 and focus on the slider. Stream loss and recovery moved the next action 0 px. Radio held −24 dBFS. Calibrate joins the row at 379 px or 371 compact. The compact field ring clears the wrapped action by 3 px.
- Lab 5209d94 has LUFS and true peak. The 20 Hz dBFS source, mute and calibration fallback are simulations. Physical touch, screen readers and live engine untested. No blockers.
- pnpm check, 173 layout checks and all 1,144 browser checks passed with three workers. Five unrelated WebKit failures on the initial run passed individually and in the final run. 48-strip medians 0.4 and 1 ms.

After approval review **pair 30 · Transport and RecordControls** using the [procedure](soft-paper.md) and [six checks](../../packages/web/docs/review/checklist.md). Open approved images and gallery, trace Lab and request fresh independent review.
Preserve TopAppBar’s fixed Play/Pause target through reversals and MonitorControls’ visible confirmation beside the focused control. At 320×300 interrupt playback with a rejected recording request. Check focus, the confirmed recording state and the next action through retry and stop.

Commit focused changes locally. Replace this file with status, evidence, blockers and a short next-pair brief. Retain this instruction and commit the handover separately. Stop for explicit approval before advancing.
