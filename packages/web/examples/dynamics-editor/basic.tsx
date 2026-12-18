import { useState } from "react";
import { DynamicsEditor } from "../../src/components/dynamics-editor";

export function BasicDynamicsEditor() {
  const [threshold, setThreshold] = useState(-18);
  const [ratio, setRatio] = useState(4);
  return (
    <DynamicsEditor
      label="Vocal dynamics"
      threshold={threshold}
      ratio={ratio}
      onThresholdLive={setThreshold}
      onThresholdCommit={setThreshold}
      onRatioLive={setRatio}
      onRatioCommit={setRatio}
    />
  );
}
