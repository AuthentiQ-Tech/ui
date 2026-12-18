import { useState } from "react";
import { NumberField } from "../../src/components/number-field";

export function BandGain() {
  const [gain, setGain] = useState(-2.5);
  return (
    <NumberField label="Band 1 gain" value={gain} onCommit={next => setGain(next ?? 0)}
      unit="dB" min={-12} max={12} step={0.1} emptyValue={0} size="compact" />
  );
}
