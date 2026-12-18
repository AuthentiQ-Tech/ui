import { useState } from "react";
import { Transport } from "../../src/components/transport";

export function BasicTransport() {
  const [playing, setPlaying] = useState(false);
  const [looping, setLooping] = useState(false);
  return (
    <Transport
      label="Session transport"
      playing={playing}
      looping={looping}
      onPlayChange={setPlaying}
      onStop={() => setPlaying(false)}
      onLoopChange={setLooping}
      onSeekBack={() => undefined}
      onSeekForward={() => undefined}
      onSkipStart={() => undefined}
    />
  );
}
