import { BusIcon, InputIcon, OutputIcon } from "@authentiq-tech/icons";
import { useState } from "react";
import { SegmentedButton } from "../../src/components/segmented-button";

export function SingleSegmentedButton() {
  const [value, setValue] = useState("input");
  return (
    <SegmentedButton aria-label="Scope" selection="single" value={value} onValueChange={setValue}
      items={[
        { value: "input", label: "Input", icon: <InputIcon /> },
        { value: "bus", label: "Bus", icon: <BusIcon /> },
        { value: "output", label: "Output", icon: <OutputIcon /> },
      ]} />
  );
}
