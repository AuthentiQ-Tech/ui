import { useState } from "react";
import { TransportToggles } from "../../src/components/transport-toggles";

export function BasicTransportToggles({ disabled = false }: { disabled?: boolean }) {
  const [mute, setMute] = useState(false);
  const [solo, setSolo] = useState(false);
  const [bypass, setBypass] = useState(false);
  const [linked, setLinked] = useState(true);
  return (
    <TransportToggles
      label="Vocal channel"
      disabled={disabled}
      mute={mute}
      solo={solo}
      bypass={bypass}
      linked={linked}
      onMuteChange={setMute}
      onSoloChange={setSolo}
      onBypassChange={setBypass}
      onLinkedChange={setLinked}
    />
  );
}
