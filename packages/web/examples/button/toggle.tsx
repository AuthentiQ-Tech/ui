import { useState } from "react";
import { Button } from "../../src/components/button";

export function ToggleButton() {
  const [on, setOn] = useState(false);
  return (
    <Button selected={on} onClick={() => setOn((value) => !value)}>
      {on ? "Live" : "Standby"}
    </Button>
  );
}
