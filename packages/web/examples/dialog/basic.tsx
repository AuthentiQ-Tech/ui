import { useState } from "react";
import { Button } from "../../src/components/button";
import { Dialog } from "../../src/components/dialog";

export function BasicDialog() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Review take</Button>
      <Dialog open={open} onOpenChange={setOpen} title="Delete the take" actions={<Button onClick={() => setOpen(false)}>Keep</Button>}>
        This removes the take.
      </Dialog>
    </>
  );
}
