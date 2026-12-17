import { useState } from "react";
import { Switch } from "../../src/components/switch";

export function BasicSwitch() {
  const [on, setOn] = useState(false);
  return (
    <Switch checked={on} onChange={(event) => setOn(event.target.checked)}>
      Show meters
    </Switch>
  );
}
