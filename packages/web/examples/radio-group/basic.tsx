import { useState } from "react";
import { RadioGroup } from "../../src/components/radio-group";

export function BasicRadioGroup() {
  const [value, setValue] = useState("analog");
  return (
    <RadioGroup
      aria-label="Input"
      name="input"
      orientation="horizontal"
      value={value}
      onValueChange={setValue}
      items={[
        { value: "analog", label: "Analog" },
        { value: "dante", label: "Dante" },
      ]}
    />
  );
}
