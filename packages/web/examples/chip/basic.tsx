import { useState } from "react";
import { Chip } from "../../src/components/chip";

export function BasicChip() {
  const [on, setOn] = useState(true);
  return (
    <Chip variant="filter" selected={on} onClick={() => setOn((value) => !value)}>
      Vocal
    </Chip>
  );
}
