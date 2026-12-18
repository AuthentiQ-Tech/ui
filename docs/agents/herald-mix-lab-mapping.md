# Herald Mix Lab mapping

Read this when you wire a Herald Mix screen to library components. The lab checkout is read-only. Do not import lab modules from this repo.

The lab lives at `../mix-lab` when both repos are siblings. Components receive plain props and callbacks. The product maps its stores onto those props.

## Rules

- Meter frames stay out of React state. Adapt the lab's `shown()` buffer to a `Signal` and pass that signal to `LevelMeter`, `LoudnessMeter`, `EqEditor`, `DynamicsEditor`, and `Timeline`.
- `onLive` maps to the lab's `previewParam`. `onCommit` maps to `finishParam` or a one-shot setter.
- Role, scene, and marker kinds are strings the product owns. Pass labels and color roles in. The library does not import the lab schema.

### Meter frame to LevelMeter

Lab `ChannelMeter` fields `peak`, `rms`, `reduction`, `stage`, `leveler` map to `LevelMeter` props `peakDbfs`, `rmsDbfs`, `gainReductionDb`, `stageGainDb`, `levelerGainDb`. Clip latch is peak at or above 0 dBFS. Peak hold is 1500 ms in the lab. Match that default.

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
