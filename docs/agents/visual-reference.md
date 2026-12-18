# Visual reference for soft paper

Read this for any new or changed UI, including standalone components, icons and illustrations. Open `/ui/foundations/paper/#visual-reference` in the built preview. The [live reference](../../apps/docs/src/PaperPage.tsx) renders approved controls with the current tokens. Use the [paper recipe](../../packages/web/docs/foundations/paper.md) for contrast and motion. Keep new studies out of this reference until approved.

Use the [shared creation guide](../../packages/web/docs/creation.md) for product evidence, comparison and verification of components, icons and illustrations.

Start with the [required checklist](../../packages/web/docs/review/checklist.md). Inspect the [mistake gallery](../../packages/web/docs/review/gallery.md) or open `/ui/foundations/paper/#corrections` to compare the actual frames.

## Approved frames

Open these PNGs in an image viewer at actual size. A text reader only shows their names. These are Chromium captures of the default study stages at revision `85094a8`, 680 CSS px viewport, 1×, default theme, standard contrast. Progress and TopAppBar use dark mode. The live reference tracks current code. These images preserve what the user approved even if shared styles drift. Change them only after explicit visual approval.

**Slider · light.** Follow the outer edges from label and value down to the rail. Compare the breathing room around the thumb with the tight spacing inside each mark. At rest the rail reads as one control. Carry those relationships into dense work without copying the stage padding.

![Slider with aligned readout and separated thumb](../../packages/web/docs/approved/approved-slider.png)

**Progress · dark.** The value is easy to find without a badge. The track recedes. The wave ends cleanly inside a fixed footprint. Play the live study to judge its movement. A meter needs the alignment and quiet track, with truthful live data in place of decorative waves.

![Progress with a quiet remaining track](../../packages/web/docs/approved/approved-progress.png)

**TopAppBar · dark.** Look at the ink of Search and Play relative to their targets and text. The opaque reading surface keeps scrolling copy clear. Toggle playback near the row break. A one-line label change once made this header grow from 64 to 108 px.

![TopAppBar with stable playback action](../../packages/web/docs/approved/approved-top-app-bar.png)

**EmptyState · light.** The folder and recording marks explain the empty state. The action remains easy to find. Inspect at compact size too. Preserve that order with longer translated copy and at the smallest illustration size.

![Empty recording folder and recovery action](../../packages/web/docs/approved/approved-empty-state.png)

## Match an approved interaction

Before editing, inspect at least two close relatives in the browser. Pick one for geometry and one for behavior. Try hover, keyboard and a reversal mid-transition. Identify which details to carry forward and which must differ for the new control.

| Approved specimen | Look closely at | Carry forward |
| --- | --- | --- |
| [Button and IconButton](../../apps/docs/src/ActionStudy.tsx) | Hold, release, then switch shape. The silhouette responds while the label stays put. | Animate a real radius from half the height. An oversized radius hides most of the interpolation. |
| [Checkbox and RadioGroup](../../apps/docs/src/ChoiceStudy.tsx) | Hover over the label, then click. The mark owns the halo even when the label owns input. | Give small marks generous targets. Match halo, ripple and focus to the visible shape. |
| [Switch and Chip](../../apps/docs/src/ToggleStudy.tsx) | Reverse a toggle before it settles. Watch the icon slot and neighboring labels. | Keep both states mounted. Reserve space for the larger mark. Move the affordance and its feedback together. |
| [SegmentedButton](../../apps/docs/src/GroupStudy.tsx) | Change selection twice. Follow the boundary shared by two segments. | Design the join separately from the outer curve. Keep intentional gaps transparent on paper. |
| [Select and Combobox](../../apps/docs/src/PickerStudy.tsx) | Open, arrow away from the saved value, cancel. | Distinguish preview from commitment. Let the primary cue lead, with quieter secondary feedback. Use these pages as the review template. |

## Critique the rendered result

1. **Hierarchy.** Look first at actual size. The current action or value should catch the eye before the illustration, surround or instructions. Remove decoration that competes. Keep blur on one borderless parent. Test the component alone on a plain surface too.
2. **Geometry.** Inspect joins enlarged, then at actual size. Check equal optical insets, shared axes, the first and last mark, narrow gaps, long labels and the smallest usable width. Look for clipped dots, patches painted over paper, accidental tangencies and asymmetric whitespace.
3. **Movement.** Describe what initiates the change, what follows and what stays fixed. Check the beginning, middle and end. Reverse direction while moving. Keep semantics immediate, preserve focus and never ease live values. Verify the final frame with reduced motion.
4. **Second pass.** Compare matching screenshots of the new and approved studies at the same viewport and theme. Exercise both directions, narrow layout, dark and high contrast. Fix discrepancies and inspect again. In the review, name one concrete comparison and any remaining compromise. Passing tests alone cannot establish visual quality.

## Minimum review page

Use [StudyLayout](../../apps/docs/src/StudyLayout.tsx) and [StudySamples](../../apps/docs/src/StudySamples.tsx). Give the live example priority, label related controls, and include a useful initial value. Show every supported variant, size and density. Put representative resting, hover, keyboard focus, press, drag, selection, disabled and error states side by side where applicable. Label simulated frames and reuse production styling. Supply replay and reduced motion, keyboard instructions, realistic product usage, code and the API link. Check each route directly. Never invent variants for a fuller gallery.

## Verify the product example

Trace the consumer before choosing a demo. Record the source path and revision, input, callback payload, state owner, commit point and fallback. If the page names a product workflow, exercise those details on the page. Label any local simulation. Keep introductory examples separate. For example, showing a WAV filename demonstrates intake. Calibration also needs a manual path, an explicit Measure action and a busy state.

Register studies in [studyCatalog](../../apps/docs/src/studyCatalog.ts) so the [browser suite](../../apps/docs/e2e/smoke.spec.ts) visits every route. Add a focused test for the most plausible wrong implementation. Examples include drag feedback disappearing over a child, a browser name replacing a path, a decorative mark stealing focus or a disabled control still committing. Verify that a same-file retry works after rejection. Capture comparable frames at the same content and density. Inspect them yourself, including the smallest icon or scene inside the component.

## Review the unmodified export in context

Use the [product checks](../../packages/web/docs/creation.md) even during a sweep. Compare the live control with its plain example before adding gallery frames. A demo that repairs contrast, radius, clipping or timing with local styles can hide a library defect. Keep simulated frames inert, label them and verify each real interaction in the playground.

Exercise the largest realistic group and the next event. For [messages](../../apps/docs/e2e/messages.spec.ts), compare one alert with five, add a sixth, dismiss a middle ID by keyboard and observe the next focus target. For time-based controls test replacement, backgrounding, interrupted motion and completion independently. Check what stays visible with motion off. When a new icon or scene participates, inspect the smallest host before and after substitution and record the distinguishing detail.

## Inspect motion at a known frame

Use [waits.spec.ts](../../apps/docs/e2e/waits.spec.ts) for an interrupted value or a spinning glyph and [artwork.spec.ts](../../apps/docs/e2e/artwork.spec.ts) for a staged scene. Locate the part that owns the animation, pause it, and set its current time to the delay plus a fraction of the computed duration. Read its transform, path or painted value. Assert a second, stationary reference such as the slot, far stop or focused action. For paths, compare the actual start and end points at quarter turns. Verify the caps stay round at full stroke width. An unchanged bounding box can conceal a moving tip. Compare the first and last frames of a loop and test a reversal before settling. Avoid fixed sleeps and assertions on class names alone.

For asynchronous work, identify the event that actually changes each state. Include separate request and reply controls in a local study when the product waits for confirmation. Test the interval between them, including a delayed cancellation. Keep the same accessible host while swapping decorative geometry. A placeholder length must never become the first measurement.

## Review both layers of an overlay

1. Put text and a contrasting silhouette behind the live export. Compare paper, solid and high contrast in Chromium and WebKit. Inspect a screenshot at rest. A browser can report a blur value and still paint sharp text through native layers.
2. Follow [modals.spec.ts](../../apps/docs/e2e/modals.spec.ts). Locate the mounted element independently of its open attribute. During entry and exit read panel and `::backdrop` opacity in the same frame. In Dialog both must be intermediate together, the scrim stays still and only the panel travels. Compare the actual painted frames too. A closed attribute alone says nothing about the last visible frame.
3. Dismiss during entry, reopen before exit finishes and wait past the old completion. Verify focus inside, no stale close, one action and no query flash. Drag from the content onto the backdrop. The draft must survive. Complete a real dismissal and check focus return, scroll unlock and removal from the top layer. Repeat with reduced motion. Avoid timers tied to one motion scheme.
4. Check the smallest glyph and the identifying detail of any illustration inside the moving host. Keep their local geometry stable relative to the panel. Let the host carry dismissal unless a separate semantic change needs its own motion.

## Check the scroll boundary

Use [SheetStudy](../../apps/docs/src/SheetStudy.tsx) with Full article, Long title, Compact and Right to left at 320 × 480. Check the live `dialog:modal` separately from the inert figures. Measure Close and the topic group, focus the article and press End. Confirm the final paragraph becomes visible and both controls keep their position. Change topics and check the heading. Reopen and check the selected topic. Repeat with short content to catch a bottom sheet that fills unused space.

During edge motion sample several frames, including the last third. Check that the visible fraction matches backdrop opacity while the sheet stays at full opacity. A small nudge and a fade can pass an edge-only check. During a handle drag the sheet should follow the pointer one for one, even at Quarter speed. The right edge in LTR must reach or exceed the viewport width. In RTL the left edge must stay at or left of zero. The bottom edge must reach or exceed the viewport height in both directions. Compare the glyph within its target, the target within the panel and the panel against the viewport. See [modals.spec.ts](../../apps/docs/e2e/modals.spec.ts).

## Resize a live selection

A screenshot at phone width misses failures that only appear after the initial layout. Use [navigation.spec.ts](../../apps/docs/e2e/navigation.spec.ts) and [NavigationStudy](../../apps/docs/src/NavigationStudy.tsx) as a regression example.

1. Start wide. Select the last tab. Narrow the same window to 320 px without reloading. Repeat in RTL. Check both tab edges against the strip and compare the center of the underline with the center of the active target. Repeat after enabling Icons. Verify a long title leaves a cue that another tab exists.
2. Scroll away manually, then change an unrelated setting such as Quarter speed. The user should keep their place. Change the value from outside the strip with Replay selection. Reveal the new target locally without moving the page.
3. Select the last rail destination. Add Search header and enable Short rail. Check that the rail scrolls, targets remain 64 px tall and the bottom label stays inside the rail. Use Tab to move focus independently of the current route. The focus ring and selected pill must remain distinguishable.
4. Pause a change between unequal labels. Compare the visible cue with its start and destination and reverse before it arrives. Inspect filled and outline silhouettes together at actual size. Check that the fallback glyph stays centered with Filled selection off. Repeat with reduced motion to verify the final cue and accessible state agree immediately.

Check a layout change **during** selection too. With Quarter speed on, switch density before the underline settles. The new width and position must both match the selected tab on the next frame. In CSS, removing a duration can leave an existing transition running on a property whose destination did not change. Use `transition-property: none` for stationary layout and enable only the intended properties during selection. Scope slow previews to that same state.

## Test the width where a row wraps

Find the first width where a real action moves onto a second row. Change the state just above and below that width. A phone and desktop screenshot can both pass while the action jumps at an intermediate width. Use [BarStudy](../../apps/docs/src/BarStudy.tsx) and [bars.spec.ts](../../apps/docs/e2e/bars.spec.ts) as a reproducible example.

1. At 400 px in TopAppBar, enable Long labels and activate Play by keyboard. Compare the header, button and SVG bounds before and after Pause appears. Repeat at 320 px. A second row is fine when space is short. The action must retain its row, focus, accessible name for the current action and optical center throughout each change.
2. Check the rendered default and compact styles. On TopAppBar the gap goes from 8 to 4 px. SceneBar label insets go from 28 to 24 px. Compare the label center with the target center in both states. An unchanged label can still be off-center if an invisible check takes space on just one side. A density attribute alone cannot prove the cascade worked. Keep the same target height.
3. At 320 px, enable Long labels in SceneBar. Request Welcome, Tab to Music, then deliver the earlier confirmation without moving focus. The check belongs to Welcome. Music must keep its entire focus ring inside the strip. Inspect both edges in RTL too. A successful focus assertion alone can pass for a button with only a few pixels visible.
4. Repeat with motion reduced. Check the rendered glyph and label together. For illustrated states, swap success and failure copy at the wrap threshold and inspect the next action and identifying detail. Reflow may move content. It must leave the explanation readable and the recovery action reachable.

## Compare simultaneous states at actual size

A single state can look right while it erases a second cue. Name the fixed landmark, the marks that may coexist and the event that removes each one. Test the smallest supported host at 1×. Check the image and accessible output together. Repeat after a resize or theme change with no new input.

Use [MeterStudy](../../apps/docs/src/MeterStudy.tsx) and [meters.spec.ts](../../apps/docs/e2e/meters.spec.ts) to reproduce the checks.

1. At 320 px, choose Vertical. Alternate Mix, Missing, Silence and Loud. Measure **each** lane relative to the paper. Centered groups can hide movement in the outer lanes. Use stable columns with room for the longest value and the missing label. Tabular figures alone cannot reserve the width of words. Check the signed label, painted fraction and spoken value separately.
2. In LevelMeter enable Stereo, Scale and Reduction at touch size. Choose Clip then Mix. Inspect the lead left lane at zero before 1.5 seconds. Look for the held line across the full clip cap and a single reduction rail beside the pair. After expiry inspect the entire cap for symmetry. Check the horizontal example too. One compressor reading gets one complete rounded track. Sampling a single pixel can miss a truncated or duplicated mark. At default vertical stereo width, omit the scale if its minus signs would touch the data.
3. Reset while Clip is still selected. Change orientation and reduction. The cap must stay cleared until a fresh clip. In Strip check, replay a clip followed by silence in the same frame. Only 03 should latch. A screenshot of the final fill alone cannot prove this.
4. Apply the same check to small artwork. In an icon with a badge, inspect the narrowest gap and defining stroke through the morph. In a compact illustration, put the longest translated caption and recovery action beside the failure scene. Reverse during entry. Verify the detail that explains the failure is visible while needed and disappears on recovery. Check the accessible name follows the same outcome.

## Check what a related component must leave behind

Review a reused control, glyph or scene with the original beside it. Name one relationship that carries over and one behavior or detail specific to the original. Exercise the old trigger in the new host. Inspect the destination **after** leaving that state. A shared drawing function can preserve a warning even when both resting screenshots look right.

- **Rail and number.** In [ReadingStudy](../../apps/docs/src/ReadingStudy.tsx) choose Zero → Above → Missing → Mix. The LoudnessMeter rail fills to its limit, clears all the way through the rounded end, then recovers with no cap. Confirm 1.2 LUFS in visible text and the accessible value while the rail is full. Compare LevelMeter at Clip → Mix. That cap must persist. See [meter tests](../../apps/docs/e2e/meters.spec.ts). Wait for the next paint before checking canvas pixels. A text update can arrive first.
- **Moving neighbors.** At 350 px enable Long label in LevelerReadout. Cycle Mix → Neutral → Missing → Boost. The right edge stayed aligned even in the broken version. The first row shrank by 15 px and moved Choir and Piano. Compare each baseline relative to the paper at the wrap threshold and on either side. Repeat with compact density and the actual product font.
- **Icon.** Compare a toggle with a one-shot action sharing a glyph. After activation and blur, check for an inherited selected fill, badge or pressed announcement. Keep the common optical center. Inspect the stroke that identifies the action at its smallest size.
- **Illustration.** Compare a retryable failure with its recovered scene in the same slot. Interrupt entry with a successful response. Check for leftover warning marks, duplicate descriptions and an obsolete retry target. Compare the next control's position through the copy change. Allow intentional reflow and preserve keyboard reachability.

A demo control should change the thing it names. Trigger missing input on the featured item alone before simulating a failure across multiple items. Search for the full exported name from the peer page and select it by keyboard.
