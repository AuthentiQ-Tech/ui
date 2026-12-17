import { Button } from "../../src/components/button";
import { Tooltip } from "../../src/components/tooltip";

export function PlainTooltip() {
  return (
    <Tooltip content="Mute this channel">
      <Button>Channel</Button>
    </Tooltip>
  );
}
