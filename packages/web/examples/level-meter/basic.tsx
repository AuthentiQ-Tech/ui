import { useState } from "react";
import { Button } from "../../src/components/button";
import { LevelMeter } from "../../src/components/level-meter";

export function BasicLevelMeter() {
  const [reset, setReset] = useState(0);
  return (
    <div className="grid justify-items-start gap-3">
      <LevelMeter
        label="Vocal"
        level={-18}
        levelRight={-22}
        peak={0}
        peakRight={-11}
        orientation="horizontal"
        scale
        resetKey={reset}
      />
      <Button variant="text" onClick={() => setReset((key) => key + 1)}>
        Reset clips
      </Button>
    </div>
  );
}
