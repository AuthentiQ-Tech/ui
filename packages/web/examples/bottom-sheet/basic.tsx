import { useState } from "react";
import { Button } from "../../src/components/button";
import { BottomSheet } from "../../src/components/bottom-sheet";

export function BasicBottomSheet() {
  const [open, setOpen] = useState(false);
  const [mono, setMono] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open levels</Button>
      <BottomSheet open={open} onOpenChange={setOpen} title="Levels">
        <Button variant="tonal" selected={mono} onClick={() => setMono(!mono)}>Mono</Button>
      </BottomSheet>
    </>
  );
}
