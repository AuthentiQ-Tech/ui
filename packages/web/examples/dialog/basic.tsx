import { useState } from "react";
import { Button } from "../../src/components/button";
import { Dialog } from "../../src/components/dialog";

export function BasicDialog() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Review take</Button>
      <Dialog open={open} onOpenChange={setOpen} title="Review take" actions={<Button onClick={() => setOpen(false)}>Done</Button>}>
        The original recording stays in your library.
      </Dialog>
    </>
  );
}
