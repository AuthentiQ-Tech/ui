import { useState } from "react";
import { Combobox } from "../../src/components/combobox";

export function BasicCombobox() {
  const [value, setValue] = useState("hall");
  return (
    <Combobox
      label="Preset"
      value={value}
      onValueChange={setValue}
      items={[
        { value: "hall", label: "Hall" },
        { value: "room", label: "Room" },
      ]}
    />
  );
}
