import { useState } from "react";
import { Knob } from "../../src/components/knob";

export function BasicKnob() {
  const [saved, save] = useState(-3);
  const [value, preview] = useState(saved);
  return (
    <div>
      <Knob label="Makeup" min={-12} max={24} step={0.1} unit="dB"
        value={value} onLive={preview} onCommit={save} />
      <p>Saved {saved.toFixed(1)} dB</p>
    </div>
  );
}
