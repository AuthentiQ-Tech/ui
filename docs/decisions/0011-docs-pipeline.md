# 0011 Docs are generated from one source

Read this when you are about to paste a prop table or a code sample into Markdown by hand.

## Context

Agents and humans need the same facts. Hand-copied props go stale. The inventory site must expose text without JavaScript.

## Decision

Source is Markdown in `packages/*/docs/**` plus example modules in `packages/web/examples/`. `scripts/build-docs.ts` generates the Props section from the TypeScript compiler API, `components.json`, `tokens.json`, `llms.txt`, `llms-full.txt`, and per-page Markdown. The site pre-renders that Markdown into HTML. `pnpm docs:lint` fails on drift, broken links, missing sections, unused examples, and an agents block over 8 KB. Do not add `react-docgen-typescript`.

The agents index line is `name | import | when | doc path`. `when` is at most 48 characters. `summary` is at most 160 characters and is not copied into the index line.

## Consequences

Button and IconButton are migrated onto this template in batch 1D. Later components start on the template. Example fences longer than one line are rejected.
