import { useState } from "react";
import { IconButton } from "../../src/components/icon-button";

function Dot() {
  return <span aria-hidden="true" className="size-5 rounded-full bg-current" />;
}

export function ToggleIconButton() {
  const [on, setOn] = useState(false);
  return <IconButton aria-label="Mute" icon={<Dot />} selected={on} selectedIcon={<Dot />} onClick={() => setOn((value) => !value)} />;
}
