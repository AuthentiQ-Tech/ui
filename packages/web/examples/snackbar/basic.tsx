import { Button } from "../../src/components/button";
import { Snackbar, toast } from "../../src/components/snackbar";

export function BasicSnackbar() {
  return (
    <>
      <Button onClick={() => toast("Take saved", { label: "Undo", onAction: () => undefined })}>Save take</Button>
      <Snackbar />
    </>
  );
}
