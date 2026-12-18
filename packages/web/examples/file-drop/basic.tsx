import { useState } from "react";
import { FileDrop } from "../../src/components/file-drop";

export function BasicFileDrop() {
  const [file, setFile] = useState<File>();
  const invalid = file && !/\.wav$/i.test(file.name);
  return <FileDrop label="Drop or choose a recording" accept=".wav" hint="One WAV file"
    error={invalid ? "Choose a WAV recording." : undefined}
    onFiles={files => setFile(files[0])}>
    <span dir="auto" role="status">{file?.name}</span>
  </FileDrop>;
}
