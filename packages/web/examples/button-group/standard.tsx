import { Button } from "../../src/components/button";
import { ButtonGroup } from "../../src/components/button-group";

export function StandardButtonGroup() {
  return (
    <ButtonGroup aria-label="Edit" variant="standard">
      <Button variant="text">Undo</Button>
      <Button variant="text">Redo</Button>
    </ButtonGroup>
  );
}
