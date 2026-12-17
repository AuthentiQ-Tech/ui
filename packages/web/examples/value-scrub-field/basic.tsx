import { useState } from "react";
import { ValueScrubField } from "../../src/components/value-scrub-field";

export function BasicValueScrubField() {
  const [value, setValue] = useState(-6);
  return <ValueScrubField label="Threshold" min={-60} max={0} step={1} unit="dB" taper="fader" value={value} onLive={setValue} onCommit={setValue} />;
}
