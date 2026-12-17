import { useState } from "react";
import { Tabs } from "../../src/components/tabs";

export function BasicTabs() {
  const [value, setValue] = useState("mix");
  return (
    <Tabs
      label="Inspector"
      value={value}
      onValueChange={setValue}
      items={[
        { value: "mix", label: "Mix" },
        { value: "takes", label: "Takes" },
      ]}
    />
  );
}
