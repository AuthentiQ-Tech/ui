import { Markers } from "../../src/components/markers";

export function BasicMarkers() {
  return <Markers label="Cues" markers={[{ id: "sermon", kind: "sermon", label: "Sermon start" }]} onSelect={() => undefined} />;
}
