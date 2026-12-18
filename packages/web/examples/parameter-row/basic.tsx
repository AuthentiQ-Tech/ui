import { useState } from "react";
import { ParameterRow } from "../../src/components/parameter-row";
import { ValueScrubField } from "../../src/components/value-scrub-field";

export function BasicParameterRow() {
  const [saved, save] = useState(-10);
  const [draft, preview] = useState<number | null>(null);
  return (
    <ParameterRow label="Glue threshold" valueLabel="Saved" value={`${saved.toFixed(1)} dB`}>
      <ValueScrubField label="Glue threshold" min={-60} max={0} step={0.1} unit="dB" defaultValue={-10}
        value={draft ?? saved} onLive={preview} onCancel={() => preview(null)}
        onCommit={value => { save(value); preview(null); }} />
    </ParameterRow>
  );
}
