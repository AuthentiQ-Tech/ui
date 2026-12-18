import { useState } from "react";
import { RecordControls } from "../../src/components/record-controls";

export function BasicRecordControls() {
  const [recording, setRecording] = useState(false);
  return <RecordControls label="Take" recording={recording} onRecordChange={setRecording} />;
}
