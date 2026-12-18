import { useState } from "react";
import { ChannelStrip } from "../../src/components/channel-strip";

export function BasicChannelStrip() {
  const [fader, setFader] = useState(-6);
  const [pan, setPan] = useState(0);
  const [mute, setMute] = useState(false);
  const [solo, setSolo] = useState(false);
  return (
    <ChannelStrip
      name="Pulpit"
      trim
      level={-12}
      fader={fader}
      pan={pan}
      mute={mute}
      solo={solo}
      onFaderLive={setFader}
      onFaderCommit={setFader}
      onPanLive={setPan}
      onPanCommit={setPan}
      onMuteChange={setMute}
      onSoloChange={setSolo}
    />
  );
}
