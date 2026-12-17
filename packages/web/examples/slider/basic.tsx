import { useState } from "react";
import { Slider } from "../../src/components/slider";

export function BasicSlider() {
  const [value, setValue] = useState(40);
  return <Slider label="Trim" min={0} max={100} value={value} onValueChange={setValue} />;
}
