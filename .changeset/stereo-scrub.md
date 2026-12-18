---
"@authentiq-tech/web": minor
---

Share Slider travel with Pan, show fractional stereo positions and support relative numeric scrubbing. Both controls restore cancelled previews and accept an optional onCancel callback.

Keep centered tracks clear of the focus ring near zero and use signed rolling Pan values. Preserve stepped precision and let relative drags reverse immediately at the limits.

Round stepped values using the precision of the range origin and step. Ignore slider key presses that leave the value unchanged.
