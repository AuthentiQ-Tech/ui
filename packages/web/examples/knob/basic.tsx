import { useState } from "react";
import { Knob } from "../../src/components/knob";

export function BasicKnob() {
  const [value, setValue] = useState(-3);
  return <Knob label="Makeup" min={-12} max={12} step={1} unit="dB" taper="fader" value={value} onLive={setValue} onCommit={setValue} />;
}
