import { useState } from "react";
import { Button } from "../../src/components/button";
import { CommandPalette } from "../../src/components/command-palette";

export function BasicCommandPalette() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState("None");
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open commands</Button>
      <output>{choice}</output>
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        label="Commands"
        onSelect={setChoice}
        items={[{ value: "save", label: "Save mix" }, { value: "export", label: "Export", disabled: true }]}
      />
    </>
  );
}
