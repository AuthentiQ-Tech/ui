import { MicIcon, MicOffIcon } from "@authentiq-tech/icons";
import { useState } from "react";
import { IconButton } from "../../src/components/icon-button";

export function ToggleIconButton() {
  const [muted, setMuted] = useState(false);
  return (
    <IconButton aria-label="Mute" icon={<MicIcon />} selectedIcon={<MicOffIcon />}
      variant="filled" selected={muted} onClick={() => setMuted(!muted)} />
  );
}
