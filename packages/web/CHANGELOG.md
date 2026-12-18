# @authentiq-tech/web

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
- c028519: Refresh interface icons, add console status and settings symbols and support five new morph pairs. Animate password visibility in TextField. Align the empty search illustration handle and respect reduced motion on illustration parts.
- c2dd49a: Record the inventory and keep the strip-bank frame clock running.
- 086fb10: Ship List, DataTable, EmptyState, Banner, and FileDrop for the pages that hold rows and files.
- 931885e: Ship the value-control hook and the level, reduction, and loudness meters.
- c028519: Add Pan and refresh the mixer, dynamics and monitoring icons. Morph speaker waves into the mute mark in MonitorControls and TransportToggles. Add the CompressorExpanderMorph and animate meter levels and radio waves independently.
- c028519: Refresh selection, playback loop, recording and stereo link artwork. Add paired chevrons, Record to Stop and Link to Unlink transitions, connect the recording and stereo controls, and illustrate stereo setup and test recording.
- c028519: Refresh timeline markers and introduce recording, scene, preset and version controls. Include Mix Lab marker kinds and shortcuts in the manifest and animate marker artwork on button hover or focus.
- a8c5573: Ship tabs, the top app bar, the navigation rail, and the stepper.
- c028519: Add Back, paired navigation and transport morphs, scoped hover and exit motion, and searchable artwork meanings. Refresh Home, Play, Pause and input setup. Exact icon names take priority over variant tags.
- 340b64b: Ship dialogs, menus, sheets, the command palette, and the split button.
- 28bf64a: Refresh Button and IconButton with size-aware corner springs, soft elevation, stable outline spacing and consistent disabled and selected states. Make paper borderless.
- d8fc22c: Refine ListItem selection and compact spacing. Add DataTable sort indicators, numeric alignment, per-column sorting, a sort lock, an empty message and optional controlled row selection.
- 0e05371: Add keyboard and motion preference support to Ripple and softer elevation and size transitions to FAB. Include Ripple in the documentation index.
- 36f7b64: Expose both Slider limits to the keyboard, align vertical handles and show focused values. Add disabled Stepper destinations, wrapping labels and motion feedback for both controls.
  
  Keep Slider stops inside the end caps and separate each handle from the track. Center Stepper feedback on the disc and animate progress in both reading directions.
- ab014cf: Draw the upcoming-product icons for church, events, account, and records.
- 29dd897: Add optional tab icons and panel associations, disabled rail destinations, bounded press feedback and reversible selection indicators. Keep overflowing tabs reachable by keyboard in either writing direction.
- 90bb40c: Keep stereo peaks and clip latches independent, expose resetKey and hold brief peaks for 1.5 seconds. Read positive gain reduction on a 0–24 dB scale and reserve a separate lane for the overlay.
  
  Accept a separate peakRight for stereo, distinguish missing samples from silence in accessible readings and keep resets intact through redraws.
  
  Show a full clip cap with a separate peak line and one rounded reduction rail per meter, shared across stereo channels.
- 1ec51d9: Add RollingNumber for discrete numeric readings. Roll changed digits on value controls, counts and progress while keeping live signals and pointer tracking immediate.
- 795ef5a: Add ScrollView with accessible native scrolling and draggable overlay thumbs. Keep the document gutter stable while dialogs and sheets lock scrolling.
- d25e3fe: Ship Checkbox, RadioGroup, Switch, Badge, StatusIndicator, and Kbd from the expressive selection tokens.
- fea14bd: Ship the bus section, decision readout, transport, record controls, markers, and scene bar.
- 8eb18ba: Use ScrollView across navigation, overlays, tables and audio workspaces. Inherit reading direction, limit automatic tab stops to overflowing content and expose ScrollView.Viewport for keyboard-managed controls.
- 088f357: Slide sheets fully in and out from their anchored edge. Add a handle that supports dragging, tapping and keyboard dismissal while leaving the content free to scroll.
- c513e52: Animate Checkbox and RadioGroup marks and add centered quarter-speed feedback. Support touch targets, compact label gaps, wrapping horizontal groups and native radio validation.
- 173ff01: Add a borderless paper Card, two spacing sizes and an optional keyboard action. Disabled cards make their contents inert. Support decorative dividers and animated logical insets.
- f94e0c5: Give Dialog and CommandPalette a responsive paper surface, solid option and reversible lift. Focus command search on entry, distinguish identical labels by ID and skip disabled commands.
- 1c8a206: Adapt EmptyState media and FileDrop spacing to compact panels. Add keyboard focus, disabled and validation states to FileDrop and allow choosing the same file again.
- 0f39391: Refresh outlined and filled fields with compact sizing, floating labels and inset focus strokes. Preserve partial numeric drafts and add bounded commits, cancellation and an optional empty-value fallback.
- ca58ae1: Use quarter-speed ripples by default. Animate ButtonGroup spacing and joined corners, stabilize segmented selections and support right-to-left keyboard navigation.
- e95563d: Add compact tooltips, preferred placement, themed paper surfaces and keyboard access to rich actions. Rich tips with actions now open on activation and use a nonmodal dialog. Add borderless keycap variants, sizes and held and unavailable states.
- 5b4cf98: Add exact text, tones and visibility to Badge. Add plain and tonal StatusIndicator surfaces in three sizes. Both support reduced motion and still diagnostic readouts.
- e9f5e4c: Add five SplitButton sizes, four styles and independent disabled targets. Share a keyboard-accessible, collision-aware paper menu with optional icons and logical alignment.
- c0f58e0: Wrap TopAppBar actions and ease scroll elevation. SceneBar now supports disabled scenes and keeps the confirmed scene visible on resize. Update accessibility queries from tablist and tab with aria-selected to group and button with aria-pressed. Each recall command is reachable with Tab.
- b22a747: Give SideSheet and BottomSheet edge motion, a solid option, compact spacing and a full Close target. SideSheet now caps at 360 px instead of 384 px.
- af90569: Align Select and Combobox with the outlined and filled fields. Add compact sizing, themed paper lists, keyboard navigation, disabled options, empty states and search cancellation.
- bbeabc7: Add two Switch tracks, optional handle icons, touch targets and boolean callbacks. Add elevated chips, stable animated filters, optional leading icons and keyboard removal for input chips.
- 3f30bc4: Keep the Fader cap inside its track and drag Knob relative to its current setting. Escape and lost capture restore the original value through onLive before the optional onCancel callback.
  
  Add small and touch Knob sizes, a value arc and signed dB readings. Refine the Fader unity marks and press feedback on both controls. Reset values now respect the configured bounds and step.
- c76f298: Give each Snackbar its full visible duration, restart after hover or focus, and export clearToasts for session changes. Add Banner severity icons, compact spacing and wrapping message actions.
- b7d42a8: Share Slider travel with Pan, show fractional stereo positions and support relative numeric scrubbing. Both controls restore cancelled previews and accept an optional onCancel callback.
- 6499877: Ship the channel strip and the strip bank, with a touch size and one shared meter canvas.
- 14ca791: Ship TextField, NumberField, Tooltip, Card, and Divider from the expressive surface tokens.
- c9f1b9c: Ship Slider, Select, Combobox, and Chip from the expressive value and choice tokens.
- 2e6871d: Ship the visual review checklist, before and after gallery, independent reviewer brief and a Playwright layout helper at `@authentiq-tech/web/review`. Refresh product instructions with `authentiq-ui init` after updating.

### Patch Changes

- 9f1093d: Keep keyboard focus visible in SceneBar and allow TopAppBar titles to truncate before actions wrap. Apply compact spacing to both bars and use the paper shadow over scrolling content.
- c422328: Keep FileDrop active across nested drag targets, refine its upload cue and ease density changes in FileDrop and EmptyState.
- 1338f57: Keep confirmations visible across tab changes and pointer handoffs. Soften Snackbar elevation and localize Banner severity color to its mark.
- 6abb2b4: Fade Dialog and CommandPalette together with their stationary backdrops. Preserve dismissal motion across native dialog implementations and ignore drags from the panel onto the backdrop.
- e08c23b: Keep navigation controls visible when their host changes size. Move one 3 px underline between tabs and crossfade optional filled rail icons in a fixed slot.
- cf77aa9: Ship shared creation and review guidance with the product agent index and all three UI skills.
- 2a4bc33: Show signed gain and LUFS to one decimal, preserve zero averages, identify missing signals and announce loudness in LUFS. Coalesce signal updates on animation frames.
  
  Keep the LUFS rail free of peak latches and reserve consistent space for signed, zero and missing readings.
- bc46702: Ship approved visual references and guide product agents through a second rendered review of screens, components, icons and illustrations.
- 08c70e4: Keep sheet headers available while long content scrolls. Settle sheet travel with the backdrop fade so the panel stays against the viewport edge.
- bce8625: Add an opt-in soft paper surface and foundation guide. Honor reduced motion inside standard motion subtrees.
- a838a11: Ease preset changes across Slider, Fader, Knob, Pan, ValueScrubField, EqEditor and DynamicsEditor. Keep input, accessible values and reduced motion immediate.
- e6f28d3: Keep Progress waves aligned across widths, clear empty rings and keep unknown waits visible with reduced motion. Rotate LoadingIndicator with the web stylesheet alone.
- 7520852: Anchor round wave tips on lines and rings, mirror the linear stop with the track, start progress from the first real sample and ease LoadingIndicator container changes without restarting its arc.
- Updated dependencies [cf7c660]
- Updated dependencies [b1b4571]
- Updated dependencies [9f1093d]
- Updated dependencies [c028519]
- Updated dependencies [beafbe4]
- Updated dependencies [c65c1c6]
- Updated dependencies [52ae909]
- Updated dependencies [b305759]
- Updated dependencies [d72c8e0]
- Updated dependencies [8872280]
- Updated dependencies [f0b7cf1]
- Updated dependencies [f22b6a9]
- Updated dependencies [3f4871b]
- Updated dependencies [3d46015]
- Updated dependencies [c028519]
- Updated dependencies [c028519]
- Updated dependencies [c2dd49a]
- Updated dependencies [086fb10]
- Updated dependencies [931885e]
- Updated dependencies [c028519]
- Updated dependencies [c028519]
- Updated dependencies [c028519]
- Updated dependencies [c028519]
- Updated dependencies [6abb2b4]
- Updated dependencies [e08c23b]
- Updated dependencies [a8c5573]
- Updated dependencies [c028519]
- Updated dependencies [340b64b]
- Updated dependencies [28bf64a]
- Updated dependencies [d8fc22c]
- Updated dependencies [0e05371]
- Updated dependencies [36f7b64]
- Updated dependencies [ab014cf]
- Updated dependencies [c028519]
- Updated dependencies [d25e3fe]
- Updated dependencies [fea14bd]
- Updated dependencies [c513e52]
- Updated dependencies [173ff01]
- Updated dependencies [f94e0c5]
- Updated dependencies [0f39391]
- Updated dependencies [ca58ae1]
- Updated dependencies [e95563d]
- Updated dependencies [5b4cf98]
- Updated dependencies [e9f5e4c]
- Updated dependencies [b22a747]
- Updated dependencies [bce8625]
- Updated dependencies [af90569]
- Updated dependencies [bbeabc7]
- Updated dependencies [6499877]
- Updated dependencies [14ca791]
- Updated dependencies [c9f1b9c]
  - @authentiq-tech/icons@0.2.0
  - @authentiq-tech/tokens@0.2.0

## 0.1.2

### Patch Changes

- Republish all packages together after correcting the npm trusted-publisher setup.
- Updated dependencies
  - @authentiq-tech/tokens@0.1.2

## 0.1.0

### Minor Changes

- 8e74924: Initial release: M3 Expressive tokens, web foundations (Button, IconButton, Ripple, theming), lint rules, and the agent setup CLI.

### Patch Changes

- Updated dependencies [8e74924]
  - @authentiq-tech/tokens@0.1.0
