import { Button } from "../../src/components/button";
import { ButtonGroup } from "../../src/components/button-group";

export function ConnectedButtonGroup() {
  return (
    <ButtonGroup aria-label="Transport">
      <Button variant="outlined">Back</Button>
      <Button variant="outlined" selected>
        Play
      </Button>
      <Button variant="outlined">Forward</Button>
    </ButtonGroup>
  );
}
