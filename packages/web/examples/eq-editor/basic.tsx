import { useState } from "react";
import { EqEditor, type EqBand } from "../../src/components/eq-editor";

const initial: EqBand[] = [
  { id: "Low", frequency: 120, gain: 2 },
  { id: "Presence", frequency: 4000, gain: 3 },
];

export function BasicEqEditor() {
  const [bands, setBands] = useState(initial);
  return (
    <EqEditor
      label="Vocal EQ"
      bands={bands}
      onBandLive={(id, gain) => setBands((current) => current.map((band) => (band.id === id ? { ...band, gain } : band)))}
      onBandCommit={(id, gain) => setBands((current) => current.map((band) => (band.id === id ? { ...band, gain } : band)))}
    />
  );
}
