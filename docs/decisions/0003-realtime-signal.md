# 0003 Real-time signal contract

Read this when you are about to store a meter level in React state.

## Context

Herald Mix paints meters from a binary frame buffer on `requestAnimationFrame`. A React render per frame cannot hold 48 strips at 30 Hz.

## Decision

Live components take `Signal<T>` with `subscribe` and `getSnapshot`. They also accept a plain `value` for tests and static pages. Drawing happens in one animation frame and writes to canvas or to element styles. The type is exported from `@authentiq-tech/web/audio`.

## Consequences

Docs for meters, analyzers, timelines, and bus history include a “Data and real-time” section. The budget is a median frame under 33 ms for 48 strips at 30 Hz. See [../agents/realtime.md](../agents/realtime.md).
