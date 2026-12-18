# Herald Mix Lab mapping

Read this when you wire a Herald Mix screen to library components. The lab checkout is read-only. Do not import lab modules from this repo.

The lab lives at `../mix-lab` when both repos are siblings. Components receive plain props and callbacks. The product maps its stores onto those props.

## Rules

- Meter frames stay out of React state. Adapt the lab's `shown()` buffer to a `Signal` and pass that signal to `LevelMeter`, `LoudnessMeter`, `EqEditor`, `DynamicsEditor`, and `Timeline`.
- `onLive` maps to the lab's `previewParam`. `onCommit` maps to `finishParam` or a one-shot setter.
- Role, scene, and marker kinds are strings the product owns. Pass labels and color roles in. The library does not import the lab schema.

### Meter frame to LevelMeter

Checked sibling revision `5209d94` under `ui/src`. In `lib/socket-binary.ts`, `decodeMeters` from `lib/binary-meters.ts` feeds `lib/meter-buffer.ts` and the playhead store. An invalid packet leaves the previous frame intact. `pushFrame` latches raw peak ≥ 0 dBFS per index and replaces a lower peak after 1500 ms. `shown()` interpolates over 33 ms. Send raw peaks through a signal for transient capture. Do not interpolate a second time.

- `components/strips/strip-canvas.ts` skips absent channels. Map `peak` to `level` in peak mode, −60…0 dBFS. Map positive `reduction` to the shared rail (up to 4 px) or GainReductionMeter, 0…24 dB. Stage and leveler marks belong to other readouts. Lab colors the whole bar at −18 and −6. The library keeps its segmented −12 and −3 zones.
- `components/channels/level-meter.tsx` maps `rmsDbfs` to `level`, `peakDbfs` to `peak` and `gainReductionDb` to `reduction`. The Lab channel view defaults missing values to −120 dBFS and 0 dB. Pass a nonfinite sample only when the host explicitly indicates an unavailable reading. A skipped packet leaves the last sample in place. Show attenuation with a minus sign above 0.05 dB and one decimal place.
- `components/strips/strip-column.tsx` uses a named button. Enter, Space or click clears each grouped slot via `clearClip` and selects the primary index through the session store. Increment the corresponding `resetKey` in the host. No engine command, permission gate, modifiers or draft. The local study isolates reset from selection. Signal holds time the first drop because equal samples can be coalesced.

### Bus frame to LoudnessMeter and BusSection

Lab `BusNumbers` fields `momentary`, `shortTerm`, `integrated`, `truePeak`, `loudness`, `limiter`, `lra`, `correlation` map to the same names on `LoudnessMeter`. History is one short-term sample per second, 600 samples. Pass it as a `Signal<number[]>`.

### Decisions

Lab `MixDecision` maps to `DecisionReadout`: `speechActive`, `duckDepth`, `vocalRideDb`, `ambienceRideDb`, `vocalLeadDb`, `bandDb`, `leads`.

### Markers and scenes

`TakeMarker` `{ frame, kind, channel, note }` maps to `Markers` items `{ id, frame, kind, channel, note }`. Kind colors come from a `kindRoles` map the product passes.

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
