import { Button } from "../../src/components/button";
import { Tooltip } from "../../src/components/tooltip";

export function RichTooltip() {
  return (
    <Tooltip variant="rich" title="On air" content="The bus is live.">
      <Button variant="outlined">Live</Button>
    </Tooltip>
  );
}
