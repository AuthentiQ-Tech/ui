import { useState } from "react";
import { Checkbox } from "../../src/components/checkbox";

export function BasicCheckbox() {
  const [checked, setChecked] = useState(false);
  return (
    <Checkbox name="archive" value="take" targetSize="touch" checked={checked} onChange={(event) => setChecked(event.target.checked)}>
      Archive the take
    </Checkbox>
  );
}
