import { useState } from "react";
import { SegmentedButton } from "../../src/components/segmented-button";

export function MultipleSegmentedButton() {
  const [value, setValue] = useState<string[]>(["peak"]);
  return (
    <SegmentedButton
      aria-label="Meters"
      selection="multiple"
      value={value}
      onValueChange={setValue}
      items={[
        { value: "peak", label: "Peak" },
        { value: "rms", label: "RMS" },
      ]}
    />
  );
}
