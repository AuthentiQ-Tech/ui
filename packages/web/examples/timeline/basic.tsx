import { useState } from "react";
import { Timeline } from "../../src/components/timeline";

export function BasicTimeline() {
  const [current, select] = useState<string>();
  return (
    <Timeline
      label="Session timeline"
      playhead={current ? 0.2 : 0}
      clips={[{ id: "talk", lane: "Talk", label: "Message", start: 0.2, end: 0.6 }]}
      selectedId={current} onSelect={select}
    />
  );
}
