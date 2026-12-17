import { useState } from "react";
import { NavigationRail } from "../../src/components/navigation-rail";

export function BasicNavigationRail() {
  const [value, setValue] = useState("board");
  return (
    <NavigationRail
      label="Sections"
      value={value}
      onValueChange={setValue}
      items={[
        { value: "board", label: "Board", icon: <span aria-hidden="true">o</span> },
        { value: "library", label: "Library", icon: <span aria-hidden="true">o</span> },
      ]}
    />
  );
}
