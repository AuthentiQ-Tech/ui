import { useState } from "react";
import { Button } from "../../src/components/button";
import { BottomSheet } from "../../src/components/bottom-sheet";

export function BasicBottomSheet() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open levels</Button>
      <BottomSheet open={open} onOpenChange={setOpen} title="Levels">
        Output
      </BottomSheet>
    </>
  );
}
