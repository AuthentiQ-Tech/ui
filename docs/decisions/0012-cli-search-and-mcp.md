# 0012 CLI search and MCP

Read this when a product agent needs a component and the agents block is not enough.

## Context

The agents block must stay at or under 8 KB, so it cannot hold props, examples, or the icon list.

## Decision

`authentiq-ui search` and `authentiq-ui show` read the installed packages’ generated files. `authentiq-ui mcp` is a stdio server with `list_components`, `get_component`, `search`, `get_tokens`, and `get_icon`. It is P1. If it cannot ship, [../plan.md](../plan.md) records it under Blockers. The server reads only installed `dist/` files, so it matches the version the product installed.

## Consequences

Document registration for Grok Build, Cursor, and Claude Code next to the CLI. `init` points at search, show, and the JSON files instead of inlining every icon name.
