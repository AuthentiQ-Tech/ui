import { useState } from "react";
import { Combobox } from "../../src/components/combobox";

export function DrumRole() {
  const [role, setRole] = useState("drums_kick");
  return (
    <Combobox label="Drum role" variant="filled" value={role} onValueChange={setRole}
      items={[
        { value: "drums_kick", label: "Kick" },
        { value: "drums_other", label: "Drums" },
        { value: "drums_overhead", label: "Overheads" },
      ]} />
  );
}
