# Visual mistakes and corrections

Compare at 1× before drawing. These are historical implementations rendered in matching test hosts with the same current theme and fonts. The right column records a correction. Only the four [approved frames](../creation.md#approved-images-included-in-this-package) are pinned design references.

| Earlier | Corrected |
| --- | --- |
| ![Partial warning cap and two thin lines](meterBefore.png) | ![Full cap and a single reduction rail](meterAfter.png) |

**Count the readings.** One compressor drives both channels. Inspect the whole cap after hold expires and follow the shared rail to its rounded end. The earlier test expected the missing half. Compare LevelMeter at `90bb40c` and `5ca3030`.

| Earlier | Corrected |
| --- | --- |
| ![Choir moves up at zero](gainBefore.png) | ![Choir stays on the same line in both samples](gainAfter.png) |

**Follow the next row.** Each panel stacks two equal slots, cut above and zero below. In a 238 px row the name used to unwrap when the sign disappeared. The next channel moved 15 px. Reserve the widest reading before wrapping the label. Compare LevelerReadout at `2a4bc33` and `9324cce`.

| Earlier | Corrected |
| --- | --- |
| ![Pause pushes the icon down a row](iconBefore.png) | ![Both commands occupy the same row](iconAfter.png) |

**Measure the glyph inside its action.** The 258 px header fits Play but runs out of room for Pause. Reserve both labels in one slot, expose only the active name and keep the morph centered. These hosts reproduce the trailing actions before and after `3cce5c1` in TopAppBar.

| Earlier | Corrected |
| --- | --- |
| ![Oversized scene pushes the action outside the panel](emptyBefore.png) | ![Compact scene leaves the action fully visible](emptyAfter.png) |

**Include the recovery action.** A drawing can be accurate in isolation and consume the room needed for the task. Check the folder detail and the entire button together. EmptyState implementations from `086fb10` and `c422328` share an intentionally constrained 184 × 248 px compact host.

| Earlier | Corrected |
| --- | --- |
| ![Left rail reaches the ring](panBefore.png) | ![Two clear gaps around the ring](panAfter.png) |

**Check one step past center.** In a 208 px Pan, select Center and press ArrowRight once. Both panels use the same current control and +0.01 reading. The first reproduces the rail offset from `422f9ec`. The left rail stopped 1 px from the middle of the handle and touched the ring. Both rails now stop 8 px away. Compare the same distances at −0.01. The label and the next row held still even in the broken version.

| Earlier | Corrected |
| --- | --- |
| ![Unmuting moves the status and Restore](stripBefore.png) | ![Both states keep the same columns](stripAfter.png) |

**Follow the action to its result.** Top shows the mixed pair, bottom shows both channels enabled. These 320 px captures use the same data and reproduce the original layout from `2b5fc36` alongside the correction. Mute and Solo held still in both. Shortening “Muted” to “On” moved the entire message beside the controls and pulled Restore up 84 px. The corrected example reserves space for the longest result. Check the next action again after restoring.

| Earlier | Corrected |
| --- | --- |
| ![The clip on Choir is outside the visible bank](bankBefore.png) | ![Choir is revealed and the red cap is visible](bankAfter.png) |

**Verify the visible result.** At 320 px, enable Touch and Compact, then activate Clip input 3. Both crops show the same latched peak. The first reproduces the initial scroll position from `f7f7757` in the corrected fixture. The second reveals Choir while the trigger keeps keyboard focus. Pulpit remains selected. Check the cap before moving to its name. Focusing the name first hides this bug.

| Earlier | Corrected |
| --- | --- |
| ![The trace crosses the disabled dot](eqBefore.png) | ![Solid muted dot over the trace](eqAfter.png) |

**Inspect the finished layers.** At 352 × 192 px, lock a zero-gain band. In `8b30505` the trace is visible through the center even with a clear gap around the handle. The corrected handle mixes its color with the plot surface at full opacity. Both canvases contain the trace. Sample a screenshot across the dot to verify what the user actually sees.

| Earlier | Corrected |
| --- | --- |
| ![The focus ring joins the first letter in Live](switchBefore.png) | ![The letter remains separate during focus](switchAfter.png) |

**Include the focus ring in the gap.** In the DynamicsEditor study at 320 px, enable Compact and focus Live by keyboard. The Switch from `8e09c60` left 4 px between track and label. Its 3 px outline plus 2 px offset consumed 5 px. In the same 208 px host, 8 px leaves 3 px clear. Test Loss and reverse the writing direction. See the [measurement procedure](layout.md#measure-the-painted-gap).

For a new recurring failure, capture both versions in the same fixture. Record the source revisions, size, trigger and invariant. Use only public synthetic data. Add a regression test. Keep these examples separate from approval baselines.
