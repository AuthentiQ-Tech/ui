# @authentiq-tech/ui

> **Internal tooling for AuthentiQ Tech-House.** Public for distribution only. We do not accept issues, feature requests, pull requests, or support questions, and APIs change without notice. MIT licensed; use at your own risk.

Wires a product repo for AI agents: AGENTS.md block, CLAUDE.md import, skills, lint checks.

## Lookup

```sh
authentiq-ui search destructive
authentiq-ui show Button
```

`search` reads `dist/components.json` from `@authentiq-tech/web` and `dist/tokens.json` from `@authentiq-tech/tokens`. `show` prints the generated component doc, including the props table.

## MCP

`authentiq-ui mcp` is a stdio server. Tools: `list_components`, `get_component`, `search`, `get_tokens`, `get_icon`.

Cursor (`.cursor/mcp.json`) and Claude Code (`.mcp.json`):

```json
{
  "mcpServers": {
    "authentiq-ui": {
      "command": "authentiq-ui",
      "args": ["mcp"]
    }
  }
}
```

Grok Build uses the same stdio command in its MCP server settings: command `authentiq-ui`, argument `mcp`.

Source and usage: https://github.com/AuthentiQ-Tech/ui
