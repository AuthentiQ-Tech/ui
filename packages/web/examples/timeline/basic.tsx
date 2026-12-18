import { Timeline } from "../../src/components/timeline";

export function BasicTimeline() {
  return (
    <Timeline
      label="Session timeline"
      playhead={0.25}
      clips={[{ id: "talk", lane: "Talk", label: "Message", start: 0.2, end: 0.6 }]}
      onSelect={() => undefined}
    />
  );
}
