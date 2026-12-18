import { useState } from "react";
import { Select } from "../../src/components/select";

const groups = ["Speech", "Music", "Playback", "Ambience"].map(label => ({
  label, value: label.toLowerCase(),
}));

export function MonitorGroup() {
  const [group, setGroup] = useState("speech");
  return <Select label="Monitor group" size="compact" solid items={groups} value={group} onValueChange={setGroup} />;
}
