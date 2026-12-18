import { useState } from "react";
import { Button } from "../../src/components/button";
import { Tooltip } from "../../src/components/tooltip";

export function MarkerHelp() {
  const [open, setOpen] = useState(false);
  return (
    <Tooltip variant="rich" title="Recording markers" content="Press M to open markers."
      open={open} onOpenChange={setOpen}
      action={<Button variant="text" onClick={() => setOpen(false)}>Got it</Button>}>
      <Button>Marker help</Button>
    </Tooltip>
  );
}
