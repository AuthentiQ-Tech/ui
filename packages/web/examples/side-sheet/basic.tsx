import { useState } from "react";
import { Button } from "../../src/components/button";
import { SideSheet } from "../../src/components/side-sheet";

export function BasicSideSheet() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open inspector</Button>
      <SideSheet open={open} onOpenChange={setOpen} title="Inspector">
        Channel notes
      </SideSheet>
    </>
  );
}
