import { MicIcon } from "@authentiq-tech/icons";
import { useState } from "react";
import { Chip } from "../../src/components/chip";

export function BasicChip() {
  const [on, setOn] = useState(true);
  return (
    <Chip variant="filter" leadingIcon={<MicIcon animate={false}/>} selected={on} onClick={() => setOn((value) => !value)}>
      Vocal
    </Chip>
  );
}
