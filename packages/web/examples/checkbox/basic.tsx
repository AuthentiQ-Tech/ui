import { useState } from "react";
import { Checkbox } from "../../src/components/checkbox";

export function BasicCheckbox() {
  const [checked, setChecked] = useState(false);
  return (
    <Checkbox checked={checked} onChange={(event) => setChecked(event.target.checked)}>
      Archive the take
    </Checkbox>
  );
}
