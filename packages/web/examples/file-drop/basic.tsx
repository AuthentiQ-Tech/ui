import { FileDrop } from "../../src/components/file-drop";

export function BasicFileDrop() {
  return <FileDrop label="Session file" hint="WAV or AIFF" onFiles={() => undefined} />;
}
