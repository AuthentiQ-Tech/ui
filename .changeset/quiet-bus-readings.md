---
"@authentiq-tech/web": patch
---

Show signed gain and LUFS to one decimal, preserve zero averages, identify missing signals and announce loudness in LUFS. Coalesce signal updates on animation frames.

Keep the LUFS rail free of peak latches and reserve consistent space for signed, zero and missing readings.
