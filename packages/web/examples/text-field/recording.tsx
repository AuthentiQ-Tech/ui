import { TextField } from "../../src/components/text-field";

export function RecordingFile() {
  return (
    <TextField label="Recording file" variant="filled" size="compact"
      prefix="/" suffix=".wav" placeholder="Rehearsal" clearable />
  );
}
