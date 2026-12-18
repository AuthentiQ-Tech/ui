import { useState } from "react";
import { Fader } from "../../src/components/fader";

export function BasicFader() {
  const [saved, save] = useState(-3);
  const [value, preview] = useState(saved);
  return (
    <div>
      <Fader label="Trim 1" min={-24} max={24} step={0.5} taper="linear" ghost={0}
        value={value} onLive={preview} onCommit={save} />
      <p>Saved {saved.toFixed(1)} dB</p>
    </div>
  );
}
