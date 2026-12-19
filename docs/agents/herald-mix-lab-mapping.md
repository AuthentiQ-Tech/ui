# Herald Mix Lab mapping

Read this when you wire a Herald Mix screen to library components. The lab checkout is read-only. Do not import lab modules from this repo.

The lab lives at `../mix-lab` when both repos are siblings. Components receive plain props and callbacks. The product maps its stores onto those props.

## Rules

- Meter frames stay out of React state. Adapt the lab's `shown()` buffer for LevelMeter, LoudnessMeter and EqEditor. Timeline takes normalized playhead positions.
- `onLive` maps to the lab's `previewParam`. `onCommit` maps to `finishParam` or a one-shot setter.
- Role, scene, and marker kinds are strings the product owns. Pass labels and color roles in. The library does not import the lab schema.

### Meter frame to LevelMeter

Checked sibling revision `5209d94` under `ui/src`. In `lib/socket-binary.ts`, `decodeMeters` from `lib/binary-meters.ts` feeds `lib/meter-buffer.ts` and the playhead store. An invalid packet leaves the previous frame intact. `pushFrame` latches raw peak ≥ 0 dBFS per index and replaces a lower peak after 1500 ms. `shown()` interpolates over 33 ms. Send raw peaks through a signal for transient capture. Do not interpolate a second time.

- `components/strips/strip-canvas.ts` skips absent channels. Map `peak` to `level` in peak mode, −60…0 dBFS. Map positive `reduction` to the shared rail (up to 4 px) or GainReductionMeter, 0…24 dB. Stage and leveler marks belong to other readouts. Lab colors the whole bar at −18 and −6. The library keeps its segmented −12 and −3 zones.
- `components/channels/level-meter.tsx` maps `rmsDbfs` to `level`, `peakDbfs` to `peak` and `gainReductionDb` to `reduction`. The Lab channel view defaults missing values to −120 dBFS and 0 dB. Pass a nonfinite sample only when the host explicitly indicates an unavailable reading. A skipped packet leaves the last sample in place. Show attenuation with a minus sign above 0.05 dB and one decimal place.
- `components/strips/strip-column.tsx` uses a named button. Enter, Space or click clears each grouped slot via `clearClip` and selects the primary index through the session store. Increment the corresponding `resetKey` in the host. No engine command, permission gate, modifiers or draft. The local study isolates reset from selection. Signal holds time the first drop because equal samples can be coalesced.

### Bus frame to LoudnessMeter and BusSection

Checked Lab `5209d94`, paths under `ui/src`. Feed `shown().stream` and `.radio` from the buffer above to separate meters. Only `momentary`, `shortTerm` and `integrated` map to LoudnessMeter. See `components/buses/bus-canvas.ts` for one-decimal LUFS. The library adds a −60…0 momentary rail. Keep true peak, processing gain, limiter, range, correlation and latency separate. The host owns history. Only `pushFrame` appends short-term readings at most once per second, up to 600. Never append on paint or replay a missing frame as zero.

`components/buses/bus-section.tsx` updates spoken short-term values every 500 ms. `components/tablet/tablet-levels.tsx` compares short-term to integrated targets. Keep those host behaviors separate. The study simulates explicit loss with NaN for all three fields, independent of radio and channel signals. A skipped packet alone keeps the previous reading.

### Signed gain to LevelerReadout

`components/strips/strip-canvas.ts` centers binary `channels[i].leveler` at zero over a 12 dB span. Pass signed dB unchanged, without limiting the text. In `components/channels/channel-table.tsx` the meter map uses channel index. `channels/level-meter.tsx` reads `levelerGainDb ?? 0` with one decimal and a positive prefix. Supply zero only for that legacy fallback. Use NaN for explicit loss. Neither reading has a hold, clip latch, reset, modifier, keyboard action, permission check or live/commit/cancel callback.

### Decisions

At Lab 5209d94, engine/src/mix/graph.rs emits decisions every 2,400 samples (20 Hz at 48 kHz). In ui/src/lib/engine-messages.ts a decisions message with channels updates stores/engine-store.ts via setDecision. components/monitor/monitor-{bar,card}.tsx read speechActive, duckDepth (unitless, two decimals) and vocalRideDb (components/format.ts, signed tenths, −∞ at or below −100). The card includes dB. Other decision fields are outside this display. Missing fields default to idle and zeros. The store retains its last frame between messages. Explicit loss in the study clears all three props, a proposed host policy. No hold, clip, reset, permissions or edits apply. The study supports snapshots and a simulated 20 Hz Signal. Send one complete DecisionFrame per update and null for deliberate loss. Signal updates suppress live announcements. The inline view follows the monitor card and includes dB.

### Compressor

At the same revision ui/src/components/inspector/{dynamics-panel,fields,param-row} resolve channel overrides before role settings and defaults. For thresholdDb (−60…0 dBFS) and ratio (1…20) use step 0.1. Defaults are 0 and 1. Pass kneeDb 0…24. Compare the clipped quadratic with lib/dynamics-math.ts and engine/src/dsp/dynamics.rs. Map the selected channel’s maxBin(post) and compGain to inputDb and gainDb. Clear the point on mismatch. The study simulates steady state at 20 Hz. Live Lab points use measured gain, including transients. The separate expander remains outside this compressor.

Lab rows call previewParam then previewParam and finishParam on commit. lib/engine.ts delegates to lib/edit-param.ts for store updates, dispatch and history. Clearing sends null via setParam. The proposed editor sends the final preview before commit. Escape replays the original value without a commit. Use onThresholdCancel and onRatioCancel to close the corresponding Lab gesture after restoration in an adapter. Shift, numeric reset and keyboard details are in [DynamicsEditor](../../packages/web/docs/components/dynamics-editor.md). No meter hold, clipping or permission gate applies.

### Markers and scenes

At 5209d94 under ui/src, components/shell/marker-menu.tsx passes recording.markers to components/record/marker-bar.tsx. Map frame, kind and occurrence to a stable ID. Supply kind, a label from note, channel or kind, and formatted time. Keep the original frame by ID. Live input disables jumps even during recording. A file jump calls actions.seek(frame) then closes the menu. Capture uses canMark for file or active live recording, canLead for a selected channel, noteRef and actions.addMarker. Keep global shortcuts in the host.

components/timeline/timeline-panel.tsx paints the store each animation frame. A file click seeks to a rounded nonnegative frame. Drag sets loop bounds. The optional Timeline file ruler takes length in frames and sampleRate in Hz. Map onSeek to actions.seek and onLoopChange to setLoop, passing sorted frames or disabling on null. Wheel zoom uses the focused ruler and Shift-wheel pans. Named jumps remain available without a ruler. lib/engine.ts updates transport optimistically and sends seek. No asynchronous acceptance or rollback in this path. CueStudy simulates 48 kHz frames bounded to 0…960000 like mix-console.tsx seekBy. Start again at zero. L switches sources in the demo only. The secondary file ruler and live marker recorder are independent simulations. No live engine, analysis buffers or global shortcuts.

At 5209d94, use scene.name for both id and label. Map null activeScene to Base. onSelect requests recall or clear. Store is separate and never recalls. See [SceneBar](../../packages/web/docs/components/scene-bar.md).

### Value edits

| Lab call | Library callback |
| --- | --- |
| `previewParam` during drag | `onLive` |
| `finishParam` on release | `onCommit` |
| `setTrim` / `commitParam` with no preview | `onCommit` only |
| Double-click reset | `defaultValue` |

### Files that stay in the product

`format.ts`, `roles.ts`, `console-mark.ts`, `layout.ts`, `fields.ts`, stores, engine clients, schema, and i18n. `mix-console.tsx` stays a layout that composes library components.

## Commands

- Search from a product repo: `pnpm exec authentiq-ui search meter` once the CLI search command exists.
- Open the component doc: `pnpm exec authentiq-ui show LevelMeter`.

## Files

- [../plan.md](../plan.md) for the full file-to-component table.
- [realtime.md](realtime.md)
- [value-controls.md](value-controls.md)

### Trim and makeup

Checked Lab `5209d94`, paths under `ui/src`. These are proposed replacements for sliders. No Lab rotary gesture, reset, Shift modifier, explicit Escape path, meter cadence, clip hold or field permission check in these views.

- `components/strips/strip-column.tsx` reads channel.trimDb or zero. Use Fader with linear −24…24 dB, step 0.5, ghost and reset at zero. Round to tenths for `channels.<index>.trimDb`.
- `components/inspector/channel-page.tsx` uses `scopedValue` in `components/inspector/fields.ts`. Use Knob with linear −12…24 dB, step 0.1. Channel scope reads `overrides.<index>.makeupDb` then `roles.<role>.compressor.makeupDb` then zero. Role scope skips the override. Reset sets zero. It does not remove the override.
- `components/draft-slider.tsx` holds a local draft. The views preview each change and preview the final value before finish. In `lib/edit-param.ts`, previewParam reads the session store, opens a gesture, applies locally and dispatches. finishParam records only changed edits. The library already sends final live before commit. Connect live to preview and commit to finish. On cancellation restore live then close the unchanged gesture. Preserve the original path and absence of overrides separately if the displayed fallback differs from stored data. The study simulates numeric edits locally without a socket or history.

## Stereo position and compressor threshold

Checked Lab `5209d94` under `ui/src`. [Local studies](../../apps/docs/src/BalanceStudy.tsx) simulate saved values and previews. [Browser checks](../../apps/docs/e2e/balance.spec.ts) cover fallback and interruption.

- `components/strips/strip-column.tsx` reads channel pan or zero. Pass −1…1 with step 0.01. Preview rounded hundredths at `channels.<index>.pan`. The strip previews the final number before finishing. The separate `channels/channel-table.tsx` commits once through onPan.
- `components/inspector/fields.ts` resolves `overrides.<index>.thresholdDb`, then `roles.<role>.compressor.thresholdDb`, then 0 dB. `dynamics-panel.tsx` and `param-row.tsx` use DraftSlider at −60…0 dB, step 0.1. Clearing an override sends null. Scrubbing is proposed. The study's missing value simulates both sources absent.
- `components/draft-slider.tsx` holds a local draft through Radix change and commit. `lib/engine.ts` connects actions to `lib/edit-param.ts`. previewParam opens the gesture, updates the store and dispatches. finishParam closes history. On cancellation restore the original preview and close the gesture without adding a user commit. Preserve absent override identity in a product adapter.
- These are event-driven settings without signal cadence, hold, clipping or a local permission gate. DraftSlider adds no Shift or cancellation handler. AuthentiQ adds Shift ×0.1, Escape and double-click or Alt-click numeric reset to zero. Arrows step, Page keys move ten steps and Home/End reach the limits.

### ParameterRow and TransportToggles

Read at Lab `5209d94` under `ui/src`. [StripControlStudy](../../apps/docs/src/StripControlStudy.tsx) simulates local state only. See the [wrap and mapping checks](../../apps/docs/e2e/layout.spec.ts).

- In `components/inspector/mix-page.tsx`, FieldList reads `globals.glue.thresholdDb` from session and presets via readFrom. A non-number falls back to the minimum. In `fields.ts` the range is −60 to 0 dB by 0.1. `param-row.tsx` rounds to step around `components/draft-slider.tsx`. Changes call previewParam. Commit previews the final number then calls finishParam. In `lib/edit-param.ts` preview updates the store and dispatches, finish closes one history gesture. This field has no override reset. The study substitutes ValueScrubField, keeps previews local and shows the last commit separately. Shift refines a drag, Escape discards it, arrows step, Page moves ten steps, Home and End reach limits and Alt-click or double-click restores the sample −10 dB.
- In `components/strips/strip-column.tsx`, an empty strip renders nothing. Mute is on if any member has enabled false. Bypass is on if any has bypass true. Missing flags therefore mean enabled and processing. Each activation writes every member via `lib/engine-channels.ts` setEnabled or setBypass and setParam on channels.index.enabled or channels.index.bypass. Solo follows the monitor channel and primary index. In `lib/engine.ts` solo remembers recall and targets the primary, preserving gain or using −20 dB. Repeating with recall active restores the live A/B monitor. The study starts with mixed flags and a stream monitor. Space or Enter activates one action. Link is a library demonstration. No permissions, metering or engine acknowledgments are simulated.

### ChannelStrip and StripBank

Checked Lab `5209d94` under `ui/src`. [BankStudy](../../apps/docs/src/BankStudy.tsx) simulates four mono inputs or one input. [Browser coverage](../../apps/docs/e2e/layout.spec.ts) crosses Speech into Music, loses a signal, clears a clip and recalls controls.

- `components/strips/strip-bank.tsx` takes session.channels or emptyChannels and collapsed from `stores/session-store.ts`. Use `strips/layout.ts` stripsByGroup to choose the visible channels. Keep role grouping, collapse and stereo pairing in the host. The study uses one ID per strip. Select on name activation and clear its latch locally. Keep the inspector ID separate from keyboard focus, Solo and the latest peak. The Clip input demo explicitly reveals the affected ID. Incoming samples never scroll the bank. Lab uses the meter button to select the primary and clear all grouped slots.
- `components/strips/strip-column.tsx` defaults missing trim and pan to zero. Pass trim for linear ±24 dB in 0.5 dB steps. Multiply Lab pan by 100 for the strip and divide by 100 before writing ±1 in hundredths. Preview tenths for trimDb and hundredths for pan at channels.index.field. On commit preview the final value then call finishParam through `lib/engine.ts` and `lib/edit-param.ts`. Escape restores the initial preview without committing. Shift slows drag, Alt-click resets to zero. Arrow steps preview then commit. Mute inverts enabled and Solo targets the primary as above. The study restores Stream on a second Solo and counts value commits only.
- `strip-canvas.ts` reads the buffer described above. Publish raw peak to capture clips between paints. Both exports use one fill, no independent hold line and a latched cap. The study generates discrete 10 Hz samples and a zero followed immediately by the previous value. Loss sends NaN. No engine, permission checks, recording locks or product-side group actions run here.

## Frequency inspector · Lab 5209d94

- In `engine/src/telemetry/spectrum.rs` a 4096 point FFT advances by at least 3200 samples at 48 kHz (up to 15 Hz, one idle frame on clear). `engine/src/control/server.rs` polls every 20 ms. In `ui/src/lib`, `socket-binary.ts` pushes decoded frames to `spectrum-buffer.ts`. `components/inspector/eq-panel.tsx` matches the latest index to the selection. Pass the selected post array as numbers or send [] on mismatch or disconnect. The cache alone cannot detect a timeout. No hold or clip latch.
- Lab's `eq-draw.ts` overlays pre and post from −90 to 0 dBFS on a log axis. SpectrumAnalyzer shows one ordered series from −60 to 0. The study simulates delivery and channel mismatch. It does not reconstruct Lab's filter response.
- The panel reads channel overrides before role EQ. Map stable IDs to array positions, preserve frequency and Q, preview the full array with previewParam at eqPath, and finishParam once on commit. On cancellation restore the starting preview. Clear the override to fall back to the role. EqEditor uses a 48 kHz cascade verified against `ui/src/lib/eq-math.ts`. Adapt `freqHz/gainDb/q` to `frequency/gain/q`. Cap the array at three. New peaks start at 1000 Hz, 0 dB, Q 1. Echo the entire edited band via `onEditLive` and keep the slot when frequencies cross. Alt-drag doubles Q per 80 px, and wheel commits after 250 ms. Keep the high-pass path separate with zero for bypass. Host owns edit permissions. The docs use simulated pre/post frames and a separate gain-only role fallback example.

## Output levels and monitor · Lab 5209d94

Under `ui/src`, `lib/binary-meters.ts` decodes stream and radio for `lib/meter-buffer.ts`. The bus packet has LUFS and true peak, no RMS/sample-peak pair. Keep the loudness mapping above. Never relabel LUFS or dBTP as dBFS. Map `shown().stream` and `.radio` to separate BroadcastBus frames. The field names follow `BusNumbers` in binary-meters.ts. Use latencyMs from the independent health poll, and pass the host’s short-term history and integrated targets (Stream −16 and Radio −23 LUFS by default). Null clears a frame. A skipped publication retains it. Keep the host’s 500 ms speech cadence. The study uses synthetic ten-minute histories, fixed demo delays and simulated measurements.

OutputStudy also demonstrates a proposed 20 Hz source with independent sample peaks. Capture every peak before paint. Reset only the affected clip. Explicit loss clears both signals with NaN. Radio stays present. The study does not reproduce history or the one-second health poll in `components/buses/bus-section.tsx`.

`components/monitor/monitor-bar.tsx` reads session.monitorDb (fallback −20 dB), selected and monitor from `stores/session-store.ts`. Without a session it renders nothing. DraftSlider uses −60…+12 dB by 0.5. Round to tenths. Through `lib/engine.ts`, `lib/edit-param.ts` previews monitorDb into the session and monitor.gainDb and sends setParam. Release previews the final value then finishes one undo gesture. Connect onLevelLive to preview and onLevelCommit to finish because the field already previews its final step. On cancel finish the restored gesture after the original preview. The separate monitor-card.tsx only calls back on commit. Omit onLevelLive in that host so the scrub field previews locally. Test both adapters by inspecting the value before release, after cancellation and after saving.

Stream and Radio map to setMonitorTarget then sendMonitor, writeLive and the monitor message. Calibrate sets calibrateOpen. No permission gate in this bar. The study models these two taps locally and shows a desktop fallback. It sends no commands. Mute, lock, explicit cancellation, Shift fine drag and Alt/double-click reset to −20 are extensions. Arrows commit half steps, Page keys five dB, Home and End reach limits. Keep routing, A/B slots, other taps and lookahead in the host.

### Transport and RecordControls

Checked Lab 5209d94 under ui/src. In components/shell/top-bar.tsx, stores/engine-store supplies connected, transport and recording. stores/session-store supplies channels and source.kind. lib/engine-messages.ts applies replies. Preserve confirmed values on failure. These commands are discrete, with no meter sampling or draft.

- Map transport.playing to Play or Pause in lib/engine.ts. Both loop endpoints present means selected. Read the latest transport before sending setLoop(enabled, 0, length). No transport means no loop request. Device input hides file controls. The top bar gates playback on connection and does not explicitly disable Loop offline. The study locks the whole group.
- lib/use-console-keys.ts binds Space and file arrows (5 seconds, Shift for 30), clamped to 0…length in 48 kHz frames. components/transport/transport-card.tsx rounds a committed frame, step 1, but has no mounted caller in this checkout. The study uses focused buttons, a 960000-frame file and a simulated one-second clock. Loop wraps at 20 seconds. Otherwise playback ends there. Skip seeks to zero. Stop combining pause and reset is a library example.
- RecordRow passes recording to components/record/record-bar.tsx. Start requires connected, device, armed state and nonempty channel selection. lib/engine-record.ts sends record v2 start with trimmed label (fallback service), sorted channel indices, stems, bits (int24 or float32) and positive planned hours (fallback 3). Stop requires connection and recording. Lock while stopping and retain the last confirmed selection. The study switches between two armed channels and none, with default options. Offline cancels a pending simulated reply. Reconnecting retains the last confirmed state. Real clients should reconcile with the latest engine snapshot. Its 800 ms reply, rejected request and retry are local. No disk write, dropout reporting, take opening or global shortcuts.

### Output assignments and console · 5209d94

Under ui/src, components/monitor/output-routes.tsx reads session.outputs from stores/session-store and fetches /api/devices once. An absent device list still offers Off and retains a saved device. The channel range includes the reported width, both saved numbers and at least two positions for a route. Each side defaults to its one-based position. Exclude the other side and the sibling bus on the same device.

Off sends null to `outputs.{stream|radio}.device`. Selecting a device sends its name. A channel selection sends one integer to `outputs.{stream|radio}.channels.{0|1}`. lib/engine.ts setParam calls lib/edit-param.ts commitParam, which applies locally, dispatches setParam and records undo. Socket writes require an open connection. No drag, fine modifier, separate preview, meter hold or permission check in these selectors.

components/mix-console.tsx composes the strips and components/scenes/scene-bar.tsx. Recall sends the scene name separately from output edits. See the scene, strip and transport mappings above. The [console](../../apps/docs/src/RoutingStudy.tsx) simulates a six-channel device, local controls, fixed readings and manual scene replies. Each row of the single-selection matrix assigns one side. Either device can be turned off, freeing both outputs. On return the study uses the first free number for each conflict. Repeatedly selecting a side’s current channel sends no change. Recall responses apply only to the current request and focus returns to the requested scene. The transport advances a 20-second demonstration clock and the Sermon cue seeks to four seconds. This fallback, the L loss shortcut and the two Pulpit gains are fixture choices. The study has no device enumeration, actual network, take writer or meter feed. [Browser checks](../../apps/docs/e2e/routing.spec.ts) cover reassignment, interruption and recovery.
