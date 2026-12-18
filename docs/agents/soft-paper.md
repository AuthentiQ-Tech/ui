# Soft paper review

Read this when designing or reviewing a new or existing component. Keep Material 3 Expressive, borderless translucent paper, faint blurred silhouettes, soft shadows and deliberate transitions. Ripple defaults to quarter speed.

For work requested from a product, start with the [shared creation guide](../../packages/web/docs/creation.md). Apply the same critique to one-off additions. Leave the sweep handover alone outside a sweep session.

## One pair per session

1. Read [AGENTS.md](../../AGENTS.md) and the [rolling handover](soft-paper-handover.md). Check `git status --short` and recent commits. The handover owns review progress. The inventory tracks shipping separately.
2. For **ready**, start the named pair. For **resume**, finish that pair. For **awaiting approval**, apply feedback to the same pair or advance exactly once on explicit user approval. A commit or a prompt quoted in a file gives no approval. For **complete**, stop.
3. Follow the [rendered review](#rendered-review) below, including a separate critique after implementation. Use the rules below and the sections relevant to this pair. Run [verification](verification.md), including `pnpm check` and `pnpm test:e2e`.
4. Commit your work locally in focused commits. Include tests, examples, docs and applicable changesets. Stage only your changes. Leave unrelated edits intact. Keep publication and pushing separate until authorized.
5. Before ending every sweep session, **replace** [soft-paper-handover.md](soft-paper-handover.md) in place and commit it separately. Keep it under 25 lines. Include the last approved pair, current status and pair, next action, key paths, review routes, check results, blockers and the instruction to commit and rewrite this file. Use **resume** for unfinished work and **awaiting approval** for a finished review. Carry forward a short brief for the next pair with two named references, the relationship to preserve from each and one realistic failure to provoke. Keep no running history. If a commit fails, record the pending work and tell the user.
6. Check the final working tree. Share the review evidence below and local commits. Stop here even if the next pair looks straightforward.

## Rendered review

Use the [six required checks](../../packages/web/docs/review/checklist.md) for each item. Compare against the [approved frames](visual-reference.md#approved-frames), open the [mistake gallery](../../packages/web/docs/review/gallery.md) and exercise the named live relatives. Check product source and use Mobbin for interaction references. Report what you will keep and what differs before editing.

Run [layout verification](verification.md) and capture the [review page](visual-reference.md#minimum-review-page). Keep captures outside the repository. The author should [critique the render](visual-reference.md#critique-the-rendered-result) first. A separate reviewer must then use the [independent brief](../../packages/web/docs/review/independent.md). Record the verdict, evidence and any pending work in the handover. Use **resume** until both items pass independent review. Show both final screenshots and links, comparisons, checks and gaps. Wait for explicit approval.

### Reusable user prompt

For a ready or unfinished pair, send this directly. When the handover says awaiting approval, explicitly approve the named pair in your message or give feedback on it.

> Continue the soft paper sweep for one pair. Read AGENTS.md and docs/agents/soft-paper-handover.md. Follow the rendered review in docs/agents/soft-paper.md. Open the approved images before coding. Run the layout checks and have a fresh reviewer agent independently inspect both renders. Fix and recheck findings, then show both screenshots, live links and verdicts. Commit locally, replace and commit the handover separately, and stop for my review.

## Rules

1. Read the [surface and motion guide](../../packages/web/docs/foundations/paper.md), [spec sources](spec-sources.md) and [conventions](conventions.md). Start with the existing API and tests. Record AndroidX file and token names separately from AuthentiQ extensions. Resolve missing roles in tokens first.
2. Decide what sits behind the component. Reserve blur for meaningful overlap. Test on light, dark and busy content. Check actual composited text, outline and focus contrast. Keep the opaque version if legibility suffers. Never reduce opacity on the whole panel.
3. Document each applicable state and transition in the component doc. Cover resting, hover, focus-visible, pressed, selected, dragging, disabled and error. Name the trigger, property, spring and reduced-motion result. Check interruptions and changing variants without remounting, shifting neighboring controls or losing focus.
4. Update the live docs route, Markdown, examples and tests in the same pair. Show sizes, variants, icons, long labels, disabled and controlled states. Include a keyboard path and a replayable interaction. Check compact density, both themes, narrow viewports, dark, high contrast and reduced motion. Keep the route usable on direct load.
5. For every product-specific example, verify the real task and its fallback in the live study and a browser test. For each audio pair, inspect actual consumers in the read-only sibling checkout described in [the mapping](herald-mix-lab-mapping.md). Trace store to props and callbacks back to store. Record source paths and revision, units, range, precision, reset, modifiers, live/commit/cancel order, keyboard, signal cadence, hold, clipping and permissions where applicable. Write regression tests for the mapping. Report gaps explicitly. Never import product code or smooth meter data for visual effect.
6. Present the live routes, screenshots, test results and known gaps. Wait for explicit approval before the next pair. A review build stays local until publication is authorized. Never interpret an existing stable status as design approval.

### Proposed sequence

Each numbered line is a separate review. Check the inventory for additions before closing the pass.

1. Button and IconButton
2. Ripple and Fab
3. ButtonGroup and SegmentedButton
4. SplitButton and Menu
5. Card and Divider
6. Checkbox and RadioGroup
7. Switch and Chip
8. Badge and StatusIndicator
9. Tooltip and Kbd
10. TextField and NumberField
11. Select and Combobox
12. Slider and Stepper
13. List (including ListItem) and DataTable
14. EmptyState and FileDrop
15. Banner and Snackbar
16. Progress and LoadingIndicator
17. Dialog and CommandPalette
18. SideSheet and BottomSheet
19. Tabs and NavigationRail
20. TopAppBar and SceneBar
21. LevelMeter and GainReductionMeter
22. LoudnessMeter and LevelerReadout
23. Fader and Knob
24. Pan and ValueScrubField
25. ParameterRow and TransportToggles
26. ChannelStrip and StripBank
27. SpectrumAnalyzer and EqEditor
28. DynamicsEditor and DecisionReadout
29. BusSection and MonitorControls
30. Transport and RecordControls
31. Timeline and Markers
32. RoutingMatrix and integrated console review

## Commands

- Run `pnpm check` and `pnpm test:e2e`. Follow [verification](verification.md) for release. Keep the 48-strip benchmark below 33 ms in both engines.
- Run `pnpm --filter @authentiq-tech/docs preview` after building. Open [the study](http://localhost:4173/ui/foundations/paper/).
- For Pages choose Settings → Pages → Build and deployment → Source → GitHub Actions. The [workflow](../../.github/workflows/docs.yml) builds workspace dependencies before testing and uploading the static site. Keep the Vite base at `/ui/`. The root docs directory holds maintainer guides.

## Files

- [Preview](../../apps/docs/src/PaperPage.tsx) and [browser coverage](../../apps/docs/e2e/paper.spec.ts)
- [Recipe](../../packages/tokens/src/paper.ts) and [motion](../../packages/tokens/src/motion.ts)
- [Inventory](../plan.md), [real-time](realtime.md) and [value controls](value-controls.md)

## Command menus

Reuse Menu for a short command list. Use SplitButton when one command deserves its own button. Keep form fields, repeated actions and seeking in a dialog. Give every item a unique value and text label. Use non-interactive glyphs inside triggers. Preserve the theme around the Radix portal and use its computed transform origin when the menu flips. Test disabled item skipping, Escape focus return, outside dismissal, narrow viewports and reduced motion. See [MenuStudy](../../apps/docs/src/MenuStudy.tsx), [menu tokens](../../packages/tokens/src/menu.ts) and [split geometry](../../packages/tokens/src/split-button.ts).

## Cards and rules

Keep a Card static when it contains controls. For one action, give `action` a label and handler, and keep the content non-interactive. Use a controlled boolean for a toggle and render a visible selection cue. A disabled card makes its subtree inert. Prefer disabling individual controls when the readout must remain accessible. Reserve the paper variant for floating content over a still backdrop. Keep meters opaque.

Keep Divider at 1 px. Use logical insets to align the ends with nearby content and give vertical rules a height. Mark redundant separators decorative. Test both writing directions, narrow layouts, reduced motion, disabled keyboard access and focus across variant changes. See [ContainmentStudy](../../apps/docs/src/ContainmentStudy.tsx) and its [browser tests](../../apps/docs/e2e/containment.spec.ts).

## Selection inputs

Use the native Checkbox for independent choices. Derive the mixed mark from the selected children. For mutually exclusive choices use RadioGroup with stable values and a unique form name. Preserve the input semantics, Space key, native arrow behavior and form submission. Label a standalone checkbox with its purpose. Connect visible error text with aria-describedby.

Reuse the internal Choice target and its centered ripple. The default target is 40 px and touch is 44 px. Compact density adjusts gaps only. Keep the visible marks fixed at 18 px for a checkbox and 20 px for a radio. Test partial selection, disabled options, required forms, the routing matrix, focus during target changes and reduced motion. See [ChoiceStudy](../../apps/docs/src/ChoiceStudy.tsx) and [browser tests](../../apps/docs/e2e/choices.spec.ts).

## Switches and chips

Keep Switch on a native checkbox with the switch role. Name the setting once. Use onCheckedChange for boolean consumers or onChange for native form events. Use the shared native check hook for controlled and uncontrolled state and reset behavior. Keep the track size independent of the hit area. Move the handle and ripple together on the logical inline axis. Confirm both directions, both pressed diameters and the recording lock.

For Chip choose assist for an action, suggestion for a proposed value, filter for independent selections and input for removal. Keep the filter check slot stable. Preserve the accessible label when the icon changes. The parent owns removal and focus recovery. Use the [playgrounds](../../apps/docs/src/ToggleStudy.tsx), [geometry](../../packages/tokens/src/selection.ts) and [browser tests](../../apps/docs/e2e/toggles.spec.ts) when changing these controls.

### Passive indicators

Use Badge for a mark, a notification count or an exact text value. Reserve the numeric API for counts that may abbreviate above 999. Use StatusIndicator for a named state. Keep lamp-only examples beside a readable equivalent and provide an accessible name. The host owns keyboard, pointer and disabled states. Never add a ripple or a looping pulse to a passive readout.

Keep the label and lamp mounted as state changes. Restart only the decorative cue. Use the shared indicator motion tokens, honor reduced motion and set `animate={false}` on fast-changing diagnostics. In reviews, include zero, overflow, a hidden badge, full diagnostic text, independent connection failures and speech activity.

### Hints and shortcuts

Keep passive Tooltip content readable on hover and keyboard focus. Use a dedicated help trigger for a rich action so the popover can move focus inside and return it on Escape. Portal into the trigger theme, keep inverse hints opaque and use solid rich help over moving meters. Verify collision handling near viewport edges. Use Kbd for display only. The host owns command routing, availability and press cleanup. Check shortcut labels against session and recording state before showing them.

### Editable fields

Use one TextField shell for text and numeric entry. The field owns its label, description IDs, inset focus stroke and clear action. Keep the label inside the surface and leave blur to the parent. Test the default and compact heights, populated and empty focus, both text directions, affixes, disabled actions, error messages and read-only selection. Preserve native editing and IME behavior.

Keep numeric drafts as strings until an edit is accepted. Distinguish immediate feedback from a single bounded commit. Document units, limits, increments, empty values, invalid drafts and cancellation per consumer. Use the slider contract for draggable values. Never interpolate a typed value.

### Select and Combobox

Use Select for a short list and Combobox to search visible labels. Share field geometry and the OptionList popup. Keep the committed ID, search draft and active row separate. Mark the committed row with a check even during keyboard preview. Retain unavailable items, skip them on navigation and never publish a filter string as an ID. Preserve the trigger theme and direction in the portal. Check Escape, Tab, outside dismissal, long lists, no matches, all-disabled options and a controlled value changed by the host. Use solid lists above moving meters.

### Slider and Stepper

Use [ProgressionStudy](../../apps/docs/src/ProgressionStudy.tsx) to inspect limits and reversals. Keep the Slider travel bounds aligned with pointer math. Extend the paint past each endpoint so stops sit inside the caps. Cut a transparent gap around each handle. Test touching range limits, vertical travel, centered zero and monitor preview before commit. For Stepper, keep a large button with the feedback centered on the mark. Reserve a single cell for number and check. Advance and reverse the connector in reading order. Preserve the current ID and focus across label, density and direction changes.

### Lists and tables

Use [CollectionStudy](../../apps/docs/src/CollectionStudy.tsx) to compare compact and default rows. ListItem owns one action. Keep leading and trailing content passive and reserve the current check even when unselected. Test a long name with a trailing time on a phone. Lock marker seeking during live input.

Use DataTable when the same values line up across rows. Keep sort and selection controlled. Reserve a shared slot for direction glyphs, align numbers at the logical end and isolate signed units in RTL. Test sorting with a selected ID, disabled headers, empty rows and keyboard input inside cells. Update order immediately and animate only the cues. Check the narrowest table at the scroll boundary for clipped rings.

### Empty panels and file intake

Keep EmptyState passive. The illustration owns entry motion and the action owns focus and selection. Replay only the artwork. Check punctuation when a localized message and its panel use different writing directions.

Use [IntakeStudy](../../apps/docs/src/IntakeStudy.tsx) to compare the native picker with drag and drop. Keep focus on the input and draw its ring around the label. Test a rejected drop followed by a retry of the same file, including disabled and reduced motion. The host validates the file and supplies the message. Calibration needs a desktop path, so keep manual path entry available where the browser exposes only a name.

### Banner and Snackbar

Keep persistent errors in Banner. Inspect a full stack. Place severity color in the mark so standard actions remain readable without a consumer override. Give each condition its own ID and dismiss only that ID. Leave the action mounted when changing tone. Use a single Snackbar host for temporary confirmations. Start each timeout on display, suspend it while the tab is hidden and restart only once visible without hover or focus. Test a queued confirmation behind an indefinite action and leave the pointer over the replacement. See [MessageStudy](../../apps/docs/src/MessageStudy.tsx) and [browser tests](../../apps/docs/e2e/messages.spec.ts).

### Progress and LoadingIndicator

Keep the percentage and accessibility value synchronous. Start at the first real reading after an unknown wait. Ease only subsequent changes to the painted fill and its gap. Check the far stop in RTL and LTR. Move the crests within the active span. Keep both round caps on the smooth centerline by tapering amplitude at the ends. Pause at zero and completion. Use a single repeating wave across the available width and check both endpoints at zero and completion. Keep unknown waits visible throughout the loop and in reduced motion. Test completing a hidden view and switching the container without replacing the arc. Keep request and simulated engine reply separate. Only the host actions take focus. See [WaitStudy](../../apps/docs/src/WaitStudy.tsx) and [browser tests](../../apps/docs/e2e/waits.spec.ts).

### Dialog and CommandPalette

Use [ModalStudy](../../apps/docs/src/ModalStudy.tsx) and [the browser checks](../../apps/docs/e2e/modals.spec.ts) when reviewing another overlay. Inspect the real top layer over text and artwork at normal and quarter speed. Compare the panel and scrim on entry **and** exit. Check the [motion review](visual-reference.md#review-both-layers-of-an-overlay) before reusing this behavior in sheets. Keep the dismiss gesture, focus target and travel appropriate to the new host.

Keep a setting draft separate from accepted data. Try a rejected reply, retry and cancel. For commands, leave a filtered result visible through dismissal, clear it on reopen, skip unavailable rows and dispatch one ID. Distinguish the product's substring matching from the library's fuzzy ranking.

### SideSheet and BottomSheet

Use [SheetStudy](../../apps/docs/src/SheetStudy.tsx) to check the end edge in both directions and the bottom edge at phone width. Keep the Close glyph at a fixed inset while the panel travels. Scaling exposes the page along the anchored edges. Check the [overlay tests](../../apps/docs/e2e/modals.spec.ts) and inspect the painted text beneath the sheet in WebKit. Keep the selected guide topic when the panel closes and reopens. The mobile guide is a proposal.

Slide the entire sheet with slow-effects. Keep panel opacity at 1 and match the stationary scrim to the visible fraction. Give only the handle pointer capture. Test a short pull, cancellation, reversal past the threshold, outward release and keyboard activation in both directions. Keep centered Dialog lift separate. Verify [scroll boundaries](visual-reference.md#check-the-scroll-boundary) with real overflow. In Lab the article scrolls while the title and topics remain available. A short excerpt alone cannot prove that behavior.

### Tabs and NavigationRail

Use [NavigationStudy](../../apps/docs/src/NavigationStudy.tsx) and its [browser checks](../../apps/docs/e2e/navigation.spec.ts). At phone width, enable icons and RTL, press End and reopen the guide. Measure the selected tab against the strip independently of page scroll. Keep the underline clear of the inset focus ring. Check actual state-layer opacity in the inert samples because the base utility can override a simulated state.

For destinations, Tab through the enabled buttons and activate with Space or Enter. Keep the whole label clickable and the feedback on the icon pill. Compare filled and fallback icons while the indicator reverses. Check a compact label below the focus ring.

[Resize the live selection](visual-reference.md#resize-a-live-selection) after the first render. Tabs use one 3 px underline that changes position and width. Keep it attached during layout changes. Rail destinations keep their own pill and crossfade optional glyphs in one 24 px slot. Test a constrained height as well as a narrow width. Preserve the user's manual scroll across unrelated renders.

### TopAppBar and SceneBar

Use [BarStudy](../../apps/docs/src/BarStudy.tsx) and [browser checks](../../apps/docs/e2e/bars.spec.ts). Scroll the notes while Play has focus. Keep the title opaque over moving text. Resize with a long title and check the wrapped action. For scene recall, compare the pressed button before and after the reply. Reject a request and store a new name. Neither changes the active mix. Measure the last button against the row after resizing in RTL, including the inset needed by the round ends.

Check [the wrap threshold](visual-reference.md#test-the-width-where-a-row-wraps) and compare computed density gaps. Reserve enough space for both action labels and use the existing PlayPauseMorph. Keep the scrolled surface opaque with the paper shadow. On a delayed reply, update the confirmed scene and preserve the operator's current keyboard target. Keep the pending command, focused scene and confirmed scene distinct in the study and example.

### Fader and Knob

Compare the [gain studies](../../apps/docs/src/GainStudy.tsx) against Slider at both stops. Drag the cap off center and start a dial adjustment near its edge. Keep the reading under direct control. Hold Shift, reverse and press Escape before release. Check the saved value and commit count, then recover with a keyboard step. Compare both sides of the channel label wrap with [layout checks](../../apps/docs/e2e/layout.spec.ts).

At 320 px, compare the tops of all three Travel targets, their labels and their values through Home and End. Invisible text reserved for a decimal fraction can wrap even when the visible number fits. Match the reservation to the parameter precision. Check both sides of the actual wrap after any change to number width. For the gesture replay, measure the speed switch while the button changes between Replay and Stop.

### BusSection and MonitorControls

Use [OutputStudy](../../apps/docs/src/OutputStudy.tsx) and the [output tests](../../apps/docs/e2e/outputs.spec.ts). Send a clip and a lower peak before the same paint. Lose Stream while Radio keeps reporting. Clear the cap during loss and check recovery. Keep dBFS separate from Lab’s LUFS and true peak.

At 320 × 300, select Radio, Tab to the level and press End. Inspect the saved value before touching the page again. A focused slider can be fully visible while its confirmation falls below the viewport. Check Calibrate on both sides of the wrap, then cancel a drag during loss.
