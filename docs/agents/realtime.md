# Real-time data

Read this when a component updates faster than a user click: meters, analyzers, timelines, bus history, or any 15–60 Hz value.

## Rules

- Do not call `setState` per frame.
- Accept a `Signal<T>` and, for tests and static docs, a plain `value`.
- `Signal<T>` is `{ subscribe(listener: () => void): () => void; getSnapshot(): T }`.
- Subscribe in an effect. Draw inside one `requestAnimationFrame` loop. Coalesce updates that arrive between frames.
- Read colors from `--md-sys-color-*` through the shared canvas helper. Re-read when `data-theme`, `data-mode`, or `data-contrast` changes on the nearest themed ancestor.
- Handle `devicePixelRatio` and element resize. Never hard-code a color.
- Respect `prefers-reduced-motion`. Values still update. Decorative motion does not.
- Performance budget: 48 strips with meters at 30 Hz, median frame under 33 ms. The benchmark page in `apps/docs` reports the number.

The contract is exported from `@authentiq-tech/web/audio`. Consumer instructions also live in `packages/web/docs/foundations/realtime.md` once that page exists, so product repos receive it from `authentiq-ui init`.

## Commands

- `pnpm --filter @authentiq-tech/web test` for the signal unit tests.
- `pnpm test:e2e` for the 48-strip benchmark after the docs site exists.

## Files

- [../decisions/0003-realtime-signal.md](../decisions/0003-realtime-signal.md)
- [../decisions/0005-meter-color-roles.md](../decisions/0005-meter-color-roles.md)
- [herald-mix-lab-mapping.md](herald-mix-lab-mapping.md)

## Prove the reading and its lifetime

- Trace a real producer and consumer. Write down units, sign, valid range, the meaning of zero, the unavailable sentinel and what happens between updates. Test these separately. A bounded numeric ARIA fallback needs explicit text when data is unavailable.
- Separate sampling from drawing. Capture peaks before coalescing paints. Send a peak and silence before one paint, then stop publishing. Verify the hold expires on time and the clip remains. Reset at a stationary peak, resize, change mode and update a sibling signal. Only a fresh peak event can latch again.
- At the tightest supported size compare the actual painted boundaries to known fractions in both orientations. Include simultaneous overlays, scale labels and independent stereo inputs. Sample the canvas backing store at its actual pixel ratio. See [meter tests](../../apps/docs/e2e/meters.spec.ts).
