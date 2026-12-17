import { useState } from "react";
import { Pan } from "../../src/components/pan";

export function BasicPan() {
  const [value, setValue] = useState(0);
  return <Pan label="Pan" value={value} onLive={setValue} onCommit={setValue} step={1} />;
}
