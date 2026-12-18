import { useState } from "react";
import { Pan } from "../../src/components/pan";

export function BasicPan() {
  const [value, setValue] = useState(0);
  return <Pan label="Pan" min={-1} max={1} value={value} onLive={setValue} onCommit={setValue} step={0.01} />;
}
