# @authentiq-tech/icons

Rounded line icons and same-hue tinted illustrations. Base icons use a 1.5-unit stroke. Filled variants indicate selection. Import `icons.css` once.

```tsx
import { StyleDoIcon } from "@authentiq-tech/icons";
import "@authentiq-tech/icons/icons.css";

<StyleDoIcon tone1="primary" />
```

`pnpm --filter @authentiq-tech/icons build` validates `svg/`, writes components, and emits `dist/manifest.json`. `fixtures/style-dont.svg` is the rejected teaching drawing. Illustrations export from `@authentiq-tech/icons/illustrations`.

Search: `authentiq-ui search style-do`.

## Motion

Every catalog export supports `animate="action"` for its own gesture. Use `animate={false}` with `hover="parent"` to start still and play on button hover or keyboard focus. Change the SVG key to replay while keeping the control and focus mounted. A test take samples the waveform, a preset confirms settings, and a recording tag swings on its eye. Entry assembles the parts and exit releases them. Reduced motion shows the destination immediately.

The artwork rules and examples live in the [creation skill](../web/skills/m3-create-icon/SKILL.md#author-one-action-per-drawing).

Keep a pair mounted. Changing `active` moves the same paths in either direction. Set the accessible label on the control to the action it will perform.

```tsx
import { HomeBackMorph, PlayPauseMorph } from "@authentiq-tech/icons";
import { SetupDeviceIllustration } from "@authentiq-tech/icons/illustrations";

<button aria-label={playing ? "Pause" : "Play"} onClick={togglePlayback}>
  <PlayPauseMorph active={playing} hover="parent" />
</button>
<HomeBackMorph active={insideSection} hover="self" />
<article>
  <div>
    <SetupDeviceIllustration hover="grandparent" animate={visible ? "enter" : "exit"} />
  </div>
</article>
```

Hover is opt-in and also responds to keyboard focus on the chosen element. Use `hover="self"` for a standalone illustration. Exit keeps the element mounted and hidden in its layout slot. If unmounting, handle the exit animation end and skip waiting when motion is reduced. Import icons.css once. Set only `tone1` to tint both planes.

Use `@authentiq-tech/icons/manifest.json` for names, meanings, imports, parts and morph pairs. The docs galleries search by meaning.

## Channel roles and audio sources

Read `channelRole` and `sourceKind` on entries in `@authentiq-tech/icons/manifest.json`. Use exact values from the session. In particular, `drums_kick`, `drums_other` and `drums_overhead` resolve to KickIcon, DrumsIcon and OverheadsIcon. The Music group spans several roles. Ignore excludes a channel from the mix. Mic Off indicates a disabled microphone.

PlaybackIcon identifies a backing track within a mix. RecordingFolderIcon identifies the session's file source. DeviceIcon identifies a live interface. Use MicOffMorph for microphone state and InputOutputMorph for signal direction.

## Mix Lab markers

Look up a recording cue by its exact `markerKind` in the manifest. The nine named cues include the product’s `markerShortcut`. The generic MarkerIcon has no shortcut. The note shortcut focuses the text field, and Enter adds the note. A lead cue needs a selected channel. The library leaves those actions to the product.

### Analysis and reports

Use SpectrumIcon for frequency levels and ChartIcon for a trend across data points. ReportIcon represents the measured results in a service report. EmailIcon identifies the delivery address. GateIcon shows a noise gate’s threshold and KnobIcon represents a rotary parameter control.

With hover enabled, SpectrumIcon moves the bands, KnobIcon turns its pointer and ScanIcon shifts its scan line. These gestures only preview the action. Keep live readings in the actual plots and controls.
