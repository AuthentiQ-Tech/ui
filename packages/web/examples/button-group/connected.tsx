import { useState } from "react";
import { Button } from "../../src/components/button";
import { ButtonGroup } from "../../src/components/button-group";

export function ConnectedButtonGroup() {
  const [playing, setPlaying] = useState(false);
  return (
    <ButtonGroup aria-label="Transport">
      <Button variant={playing ? "tonal" : "filled"} onClick={() => setPlaying(true)}>Play</Button>
      <Button variant="outlined" onClick={() => setPlaying(false)}>Pause</Button>
    </ButtonGroup>
  );
}
