import { Dialog } from "../../src/components/dialog";
import { useState } from "react";
import { MonitorControls } from "../../src/components/monitor-controls";

export function BasicMonitorControls() {
  const [level, preview] = useState(-20);
  const [saved, save] = useState(-20);
  const [open, calibrate] = useState(false);
  const [muted, mute] = useState(false);
  return <>
    <MonitorControls label="Headphones" level={level} maxLevel={12} levelStep={0.5} defaultLevel={-20}
      muted={muted} onLevelLive={preview} onLevelCommit={save} onMutedChange={mute} onCalibrate={() => calibrate(true)} />
    <p>Saved {saved.toFixed(1)} dB</p>
    <Dialog solid open={open} onOpenChange={calibrate} title="Calibrate headphones">Connect the desktop app to calibrate.</Dialog>
  </>;
}
