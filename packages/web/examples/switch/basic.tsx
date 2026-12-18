import { useState } from "react";
import { Switch } from "../../src/components/switch";

export function BasicSwitch() {
  const [on, setOn] = useState(false);
  return (
    <Switch icons="selected" checked={on} onCheckedChange={setOn}>
      Show meters
    </Switch>
  );
}
