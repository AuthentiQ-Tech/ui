import { useState } from "react";
import { MonitorControls } from "../../src/components/monitor-controls";

export function BasicMonitorControls() {
  const [level, setLevel] = useState(-12);
  const [muted, setMuted] = useState(false);
  return <MonitorControls label="Headphones" level={level} muted={muted} onLevelLive={setLevel} onLevelCommit={setLevel} onMutedChange={setMuted} onCalibrate={() => undefined} />;
}
