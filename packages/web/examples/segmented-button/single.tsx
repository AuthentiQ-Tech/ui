import { useState } from "react";
import { SegmentedButton } from "../../src/components/segmented-button";

export function SingleSegmentedButton() {
  const [value, setValue] = useState("input");
  return (
    <SegmentedButton
      aria-label="Scope"
      selection="single"
      value={value}
      onValueChange={setValue}
      items={[
        { value: "input", label: "Input" },
        { value: "bus", label: "Bus" },
        { value: "output", label: "Output" },
      ]}
    />
  );
}
