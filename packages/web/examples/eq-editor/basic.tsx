import { useState } from "react";
import { EqEditor, type EqBand } from "../../src/components/eq-editor";

const initial: EqBand[] = [
  { id: "Low", frequency: 60, gain: 3, q: 0.7 },
  { id: "Body", frequency: 320, gain: -4, q: 1.4 },
  { id: "Presence", frequency: 4000, gain: 5, q: 2 },
];

export function BasicEqEditor() {
  const [bands, setBands] = useState(initial);
  const [draft, preview] = useState<EqBand | null>(null);
  const [cutoff, tune] = useState(80);
  return (
    <EqEditor
      label="Vocal EQ"
      bands={bands.map(b => b.id === draft?.id ? draft : b)}
      highPassHz={cutoff}
      onHighPassLive={tune}
      onEditLive={preview}
      onEditCancel={() => preview(null)}
      onEditCommit={next => {
        setBands(list => list.map(b => b.id === next.id ? next : b));
        preview(null);
      }}
    />
  );
}
