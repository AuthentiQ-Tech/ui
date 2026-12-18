import { useState } from "react";
import { Markers } from "../../src/components/markers";

export function BasicMarkers() {
  const [current, select] = useState<string>();
  return <Markers label="Cues" markers={[{ id: "sermon", kind: "sermon", label: "Sermon start", time: "0:12" }]} selectedId={current} onSelect={select} />;
}
