import { useState } from "react";
import { Button } from "../../src/components/button";
import { SideSheet } from "../../src/components/side-sheet";

export function BasicSideSheet() {
  const [open, setOpen] = useState(false);
  const [mono, setMono] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open inspector</Button>
      <SideSheet open={open} onOpenChange={setOpen} title="Inspector">
        <Button variant="tonal" selected={mono} onClick={() => setMono(!mono)}>Mono</Button>
      </SideSheet>
    </>
  );
}
