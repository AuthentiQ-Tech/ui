# Soft paper handover

**Awaiting approval · Pair 32 · RoutingMatrix and integrated console**. Last approved pair 31, Timeline and Markers. Stop for explicit approval. After approval mark the sweep complete. All 64 shipped components have studies, including ScrollView. No further pair is queued.

- Review [RoutingMatrix](http://127.0.0.1:4194/ui/components/routing-matrix/) and [console](http://127.0.0.1:4194/ui/showcase/?mode=dark) on index-DfoP4VDw.js. Captures in /private/tmp/{matrix,console}{,edge}32.png.
- 9e326a5 pins sources and reveals focused destinations. a24da51 wires [studies](../../apps/docs/src/RoutingStudy.tsx), [Lab 5209d94](herald-mix-lab-mapping.md) and [tests](../../apps/docs/e2e/routing.spec.ts).
- Author and independent review passed both. At 320×300 compact touch RTL, Tab to Lobby and press Space. Restore stays fixed. Table height stays 216 px across 639–640 and 679–680 px. Compare Checkbox target and StripBank identity.
- During Message recall hold Stream L to 6 and press L twice. Interface retains focus and Stream stays 1/2 until a fresh press. Holding Message through loss at 392 and 393 px leaves Welcome selected. Rejecting the return preserves Message.
- pnpm check, 196 layout checks and 1,230 browser checks passed with three workers. Two WebKit motion failures on the first run cleared. Strip medians 0.4 and 1 ms.
- Local fixture with fixed readings and manual replies. No real device, engine, late packet injection, physical touch or screen reader verification. No blockers.

Commit changes locally. Replace and commit this file separately, keeping this instruction. Stop for review. No publication or push.
