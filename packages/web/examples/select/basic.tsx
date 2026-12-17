import { useState } from "react";
import { Select } from "../../src/components/select";

export function BasicSelect() {
  const [value, setValue] = useState("mic");
  return (
    <Select
      label="Source"
      value={value}
      onValueChange={setValue}
      items={[
        { value: "mic", label: "Mic" },
        { value: "dante", label: "Dante" },
      ]}
    />
  );
}
