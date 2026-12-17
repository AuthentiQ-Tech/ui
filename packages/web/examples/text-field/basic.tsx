import { useState } from "react";
import { TextField } from "../../src/components/text-field";

export function BasicTextField() {
  const [value, setValue] = useState("");
  return <TextField label="Session" value={value} onChange={(event) => setValue(event.target.value)} supportingText="Shown on the slate" />;
}
