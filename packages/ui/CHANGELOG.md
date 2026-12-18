# @authentiq-tech/ui

## 0.2.0

### Minor Changes

- cf7c660: Add a selected state to Button, and ship ButtonGroup, SegmentedButton, and Fab from the expressive token files.
- b1b4571: Add the audio entry, compact density, and a private inventory site shell.
- beafbe4: Ship the UI chrome icon set, including filled forms and the draw, pop, loop, and morph defaults.
- c65c1c6: Ship the timeline, the monitor controls, and the routing matrix.
- 52ae909: Ship the fader, knob, pan, scrub field, transport toggles, and parameter row.
- b305759: Generate props from the TypeScript compiler and add search, show, and an MCP server that read the installed catalog.
- d72c8e0: Ship the spectrum analyzer and the EQ and dynamics editors.
- 8872280: Ship the snackbar queue, progress indicator, and loading spinner for short feedback.
- f0b7cf1: Draw the Herald Mix icon set, including filled forms and the morph and loop marks.
- f22b6a9: Add the icon package, its validator, and lint rules that reject foreign icon sets and inline SVG.
- 3f4871b: Draw the empty, system, setup, and inventory illustrations on the 320 canvas.
- c2dd49a: Record the inventory and keep the strip-bank frame clock running.
- 086fb10: Ship List, DataTable, EmptyState, Banner, and FileDrop for the pages that hold rows and files.
- 931885e: Ship the value-control hook and the level, reduction, and loudness meters.
- a8c5573: Ship tabs, the top app bar, the navigation rail, and the stepper.
- c028519: Add Back, paired navigation and transport morphs, scoped hover and exit motion, and searchable artwork meanings. Refresh Home, Play, Pause and input setup. Exact icon names take priority over variant tags.
- 340b64b: Ship dialogs, menus, sheets, the command palette, and the split button.
- ab014cf: Draw the upcoming-product icons for church, events, account, and records.
- d25e3fe: Ship Checkbox, RadioGroup, Switch, Badge, StatusIndicator, and Kbd from the expressive selection tokens.
- fea14bd: Ship the bus section, decision readout, transport, record controls, markers, and scene bar.
- 6499877: Ship the channel strip and the strip bank, with a touch size and one shared meter canvas.
- 14ca791: Ship TextField, NumberField, Tooltip, Card, and Divider from the expressive surface tokens.
- c9f1b9c: Ship Slider, Select, Combobox, and Chip from the expressive value and choice tokens.

### Patch Changes

- 48142e6: Find tokens, icons and illustrations installed as nested web dependencies when the product has no direct install.

## 0.1.2

### Patch Changes

- Republish all packages together after correcting the npm trusted-publisher setup.

## 0.1.1

### Patch Changes

- 2bd1beb: `init` and `check` accept `--package <dir>` for repos whose frontend lives in a subfolder (e.g. `ui/`). Agent files stay at the repo root, and the doc and skill paths in the AGENTS.md block point at the real install.

## 0.1.0

### Minor Changes

- 8e74924: Initial release: M3 Expressive tokens, web foundations (Button, IconButton, Ripple, theming), lint rules, and the agent setup CLI.
