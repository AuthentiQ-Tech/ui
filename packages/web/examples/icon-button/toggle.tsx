import { useState } from "react";
import { IconButton } from "../../src/components/icon-button";

function Dot() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="6" fill="currentColor" />
    </svg>
  );
}

export function ToggleIconButton() {
  const [on, setOn] = useState(false);
  return <IconButton aria-label="Mute" icon={<Dot />} selected={on} selectedIcon={<Dot />} onClick={() => setOn((value) => !value)} />;
}
