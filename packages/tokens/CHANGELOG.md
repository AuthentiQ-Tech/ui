# @authentiq-tech/tokens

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
- 340b64b: Ship dialogs, menus, sheets, the command palette, and the split button.
- 28bf64a: Refresh Button and IconButton with size-aware corner springs, soft elevation, stable outline spacing and consistent disabled and selected states. Make paper borderless.
- d8fc22c: Refine ListItem selection and compact spacing. Add DataTable sort indicators, numeric alignment, per-column sorting, a sort lock, an empty message and optional controlled row selection.
- 0e05371: Add keyboard and motion preference support to Ripple and softer elevation and size transitions to FAB. Include Ripple in the documentation index.
- 36f7b64: Expose both Slider limits to the keyboard, align vertical handles and show focused values. Add disabled Stepper destinations, wrapping labels and motion feedback for both controls.
  
  Keep Slider stops inside the end caps and separate each handle from the track. Center Stepper feedback on the disc and animate progress in both reading directions.
- ab014cf: Draw the upcoming-product icons for church, events, account, and records.
- d25e3fe: Ship Checkbox, RadioGroup, Switch, Badge, StatusIndicator, and Kbd from the expressive selection tokens.
- fea14bd: Ship the bus section, decision readout, transport, record controls, markers, and scene bar.
- c513e52: Animate Checkbox and RadioGroup marks and add centered quarter-speed feedback. Support touch targets, compact label gaps, wrapping horizontal groups and native radio validation.
- 173ff01: Add a borderless paper Card, two spacing sizes and an optional keyboard action. Disabled cards make their contents inert. Support decorative dividers and animated logical insets.
- 0f39391: Refresh outlined and filled fields with compact sizing, floating labels and inset focus strokes. Preserve partial numeric drafts and add bounded commits, cancellation and an optional empty-value fallback.
- ca58ae1: Use quarter-speed ripples by default. Animate ButtonGroup spacing and joined corners, stabilize segmented selections and support right-to-left keyboard navigation.
- e95563d: Add compact tooltips, preferred placement, themed paper surfaces and keyboard access to rich actions. Rich tips with actions now open on activation and use a nonmodal dialog. Add borderless keycap variants, sizes and held and unavailable states.
- 5b4cf98: Add exact text, tones and visibility to Badge. Add plain and tonal StatusIndicator surfaces in three sizes. Both support reduced motion and still diagnostic readouts.
- e9f5e4c: Add five SplitButton sizes, four styles and independent disabled targets. Share a keyboard-accessible, collision-aware paper menu with optional icons and logical alignment.
- b22a747: Give SideSheet and BottomSheet edge motion, a solid option, compact spacing and a full Close target. SideSheet now caps at 360 px instead of 384 px.
- bce8625: Add an opt-in soft paper surface and foundation guide. Honor reduced motion inside standard motion subtrees.
- af90569: Align Select and Combobox with the outlined and filled fields. Add compact sizing, themed paper lists, keyboard navigation, disabled options, empty states and search cancellation.
- bbeabc7: Add two Switch tracks, optional handle icons, touch targets and boolean callbacks. Add elevated chips, stable animated filters, optional leading icons and keyboard removal for input chips.
- 6499877: Ship the channel strip and the strip bank, with a touch size and one shared meter canvas.
- 14ca791: Ship TextField, NumberField, Tooltip, Card, and Divider from the expressive surface tokens.
- c9f1b9c: Ship Slider, Select, Combobox, and Chip from the expressive value and choice tokens.

### Patch Changes

- 9f1093d: Keep keyboard focus visible in SceneBar and allow TopAppBar titles to truncate before actions wrap. Apply compact spacing to both bars and use the paper shadow over scrolling content.
- 6abb2b4: Fade Dialog and CommandPalette together with their stationary backdrops. Preserve dismissal motion across native dialog implementations and ignore drags from the panel onto the backdrop.
- e08c23b: Keep navigation controls visible when their host changes size. Move one 3 px underline between tabs and crossfade optional filled rail icons in a fixed slot.
- f94e0c5: Give Dialog and CommandPalette a responsive paper surface, solid option and reversible lift. Focus command search on entry, distinguish identical labels by ID and skip disabled commands.

## 0.1.2

### Patch Changes

- Republish all packages together after correcting the npm trusted-publisher setup.

## 0.1.0

### Minor Changes

- 8e74924: Initial release: M3 Expressive tokens, web foundations (Button, IconButton, Ripple, theming), lint rules, and the agent setup CLI.
