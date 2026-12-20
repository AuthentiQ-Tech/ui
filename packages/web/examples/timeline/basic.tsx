import { useState } from "react";
import { Timeline } from "../../src/components/timeline";

export function BasicTimeline() {
  const [current, select] = useState<string>();
  const [frame, seek] = useState(0);
  const [loop, selectLoop] = useState<readonly [number, number] | null>(null);
  return (
    <Timeline
      label="Session timeline"
      playhead={frame / 5000}
      file={{id:"voice", length:5000, sampleRate:1000, peaks:[0.2,-0.9,0.4,0,0.2],
        loop, onSeek:seek, onLoopChange:selectLoop}}
      clips={[{ id: "talk", lane: "Talk", label: "Message", start: 0.2, end: 0.6 }]}
      selectedId={current} onSelect={id=>{select(id);seek(1000);}}
    />
  );
}
