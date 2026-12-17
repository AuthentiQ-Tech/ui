# 0002 One web package with subpaths

Read this when you are about to add a second published React package for components.

## Context

Products should take one dependency and one agents block for UI components. Audio and server code have different runtime constraints.

## Decision

`@authentiq-tech/web` exports `.` for general components, `./audio` for pro-audio components, and `./server` for the RSC theme helper. Each client entry starts with `"use client"`.

## Consequences

`package.json` `exports` and `tsup.config.ts` grow one entry per subpath. Docs frontmatter carries `category`. The agents block groups by category and prints the import path. Icons are a separate package. See [0007-icons-package.md](0007-icons-package.md).
