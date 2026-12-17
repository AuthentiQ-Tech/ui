---
"@authentiq-tech/ui": patch
---

`init` and `check` accept `--package <dir>` for repos whose frontend lives in a subfolder (e.g. `ui/`). Agent files stay at the repo root, and the doc and skill paths in the AGENTS.md block point at the real install.
