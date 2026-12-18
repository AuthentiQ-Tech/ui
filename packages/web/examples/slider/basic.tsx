import { useState } from "react";
import { Slider } from "../../src/components/slider";

export function BasicSlider() {
  const [value, setValue] = useState(-20);
  return <Slider label="Studio monitor level" showValue unit="dB" min={-60} max={12} step={0.5} defaultValue={-20} value={value} onValueChange={setValue} />;
}
