import { useState } from "react";
import { RecordControls } from "../../src/components/record-controls";

export function BasicRecordControls({ connected = true }: { connected?: boolean } = {}) {
  const [recording, setRecording] = useState(false);
  return <RecordControls label="Take" disabled={!connected} recording={recording} onRecordChange={setRecording} />;
}
