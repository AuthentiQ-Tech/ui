import { useState } from "react";
import { Fader } from "../../src/components/fader";

export function BasicFader() {
  const [value, setValue] = useState(-12);
  return <Fader label="Channel" value={value} onLive={setValue} onCommit={setValue} step={1} ghost={0} />;
}
