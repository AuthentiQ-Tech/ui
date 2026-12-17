# 0014 No table or list virtualizer yet

Read this when a strip bank or data table looks like it needs TanStack Virtual.

## Context

The lab paints strip meters on one canvas over a row of DOM strips. A virtualizer fights that canvas.

## Decision

Do not add `@tanstack/react-table` or `@tanstack/react-virtual` in the first build. `DataTable` is our own table. `StripBank` uses one shared meter canvas. If the 48-strip benchmark misses 33 ms, record the miss under Blockers in [../plan.md](../plan.md) and add virtualization in a new ADR that links here.

## Consequences

Channel counts around 48 stay as DOM nodes plus one canvas. Do not “just add” a virtualizer inside a component batch.
