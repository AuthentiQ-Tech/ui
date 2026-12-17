import { useState } from "react";
import { ParameterRow } from "../../src/components/parameter-row";
import { ValueScrubField } from "../../src/components/value-scrub-field";

export function BasicParameterRow() {
  const [value, setValue] = useState(-24);
  return (
    <ParameterRow label="Gate" value={`${value} dB`}>
      <ValueScrubField label="Gate amount" min={-60} max={0} step={1} unit="dB" value={value} onLive={setValue} onCommit={setValue} />
    </ParameterRow>
  );
}
