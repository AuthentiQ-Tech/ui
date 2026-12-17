import { useState } from "react";
import { Button } from "../../src/components/button";
import { CommandPalette } from "../../src/components/command-palette";

export function BasicCommandPalette() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open commands</Button>
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        label="Commands"
        onSelect={() => undefined}
        items={[{ value: "save", label: "Save mix" }]}
      />
    </>
  );
}
