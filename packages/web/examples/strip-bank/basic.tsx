import { useState } from "react";
import { StripBank, type StripChannel } from "../../src/components/strip-bank";

const start: StripChannel[] = [
  { id: "aisle", name: "Aisle", level: -18, fader: -6, pan: -20, mute: false, solo: false },
  { id: "boom", name: "Boom", level: -12, fader: -3, pan: 20, mute: false, solo: false },
];

export function BasicStripBank() {
  const [selected, select] = useState("aisle");
  const [channels, setChannels] = useState(start);
  function patch(id: string, next: Partial<StripChannel>) {
    setChannels((current) => current.map((channel) => (channel.id === id ? { ...channel, ...next } : channel)));
  }
  return (
    <StripBank
      label="Channels"
      selectedId={selected}
      onSelect={select}
      trim
      groups={[{ id: "room", label: "Room", channels: channels.slice(0, 1) },
        { id: "stage", label: "Stage", channels: channels.slice(1) }]}
      onFaderLive={(id, fader) => patch(id, { fader })}
      onFaderCommit={(id, fader) => patch(id, { fader })}
      onPanLive={(id, pan) => patch(id, { pan })}
      onPanCommit={(id, pan) => patch(id, { pan })}
      onMuteChange={(id, mute) => patch(id, { mute })}
      onSoloChange={(id, solo) => patch(id, { solo })}
    />
  );
}
