import { useState } from "react";
import { NumberField } from "../../src/components/number-field";

export function BasicNumberField() {
  const [value, setValue] = useState<number | null>(0);
  return <NumberField label="Gain" unit="dB" value={value} onValueChange={setValue} />;
}
