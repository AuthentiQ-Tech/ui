import { useState } from "react";
import { EqEditor, type EqBand } from "../../src/components/eq-editor";

const initial: EqBand[] = [
  { id: "Low", frequency: 60, gain: 2 },
  { id: "Presence", frequency: 62, gain: 3 },
];

export function BasicEqEditor() {
  const [active, select] = useState("Low");
  const [bands, setBands] = useState(initial);
  return (
    <EqEditor
      label="Vocal EQ"
      activeId={active}
      onFocus={event => select(event.target.getAttribute("aria-label") ?? active)}
      bands={bands}
      onBandLive={(id, gain) => setBands((current) => current.map((band) => (band.id === id ? { ...band, gain } : band)))}
      onBandCommit={(id, gain) => setBands((current) => current.map((band) => (band.id === id ? { ...band, gain } : band)))}
    />
  );
}
