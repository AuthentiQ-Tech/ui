import { Button, Switch } from "@authentiq-tech/web";
import { DecisionReadout, DynamicsEditor } from "@authentiq-tech/web/audio";
import { useRef, useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Choose, Scene, Usage } from "./StudySamples";

const presets = [{ threshold: -18, ratio: 4 }, { threshold: -36, ratio: 8 }] as const;
const samples = {
  Speech: { speechActive: true, duckDepth: 0.65, vocalRideDb: -3.2 },
  Idle: { speechActive: false, duckDepth: 0, vocalRideDb: 0 },
  Boost: { speechActive: true, duckDepth: 0.08, vocalRideDb: 2.4 },
  Missing: null,
};
function decisions(frame: typeof samples[keyof typeof samples]) {
  if (!frame) return {};
  const db = frame.vocalRideDb;
  return {
    speech: frame.speechActive ? "Active" : "Idle",
    duck: frame.duckDepth.toFixed(2),
    ride: (db > 0 ? "+" : "") + db.toFixed(1) + " dB",
  };
}
const row = "flex flex-wrap items-center gap-3";
const note = "text-body-medium text-on-surface-variant";

export function DynamicsStudy({editor, ...props}: StudyProps & {editor: boolean}) {
  const [compact, condense] = useState(false);
  const [still, reduce] = useState(false);
  const [slow, slowDown] = useState(false);
  const [locked, lock] = useState(false);
  const [sample, choose] = useState<keyof typeof samples>("Speech");
  const [threshold, setThreshold] = useState(-18);
  const [ratio, setRatio] = useState(4);
  const [saved, save] = useState<{threshold: number; ratio: number}>(presets[0]);
  const result = useRef<HTMLDivElement>(null);
  function reveal() {
    const panel = result.current;
    if (!panel) return;
    panel.scrollIntoView({ block: panel.offsetHeight > window.innerHeight ? "end" : "nearest" });
  }
  function showFrame(frame: keyof typeof samples) {
    choose(frame);
    reveal();
  }
  function recall() {
    reveal();
    const next = saved.threshold === -36 ? presets[0] : presets[1];
    setThreshold(next.threshold);
    setRatio(next.ratio);
    save(next);
  }
  return <StudyLayout {...props} slug={editor ? "dynamics-editor" : "decision-readout"}>
    <header className="grid gap-2">
      <h1 className="wrap-anywhere text-headline-large sm:text-display-large">{editor ? "DynamicsEditor" : "DecisionReadout"}</h1>
      <p className={note}>{editor ? "Set the level where compression starts and the slope above it." : "Check how speech changes the mix."}</p>
    </header>
    <div data-density={compact ? "compact" : "default"} data-still={still || undefined} data-slow={slow || undefined} className="grid min-w-0 gap-8">
      <div role="region" aria-label="Playground" className="grid min-w-0 items-center gap-7 lg:grid-cols-2">
        <Scene>
          <div className={"grid w-full min-w-0 max-w-sm py-6 " + (compact ? "gap-2" : "gap-4")}>
            <h2 className="text-title-medium">{editor ? "Lead vocal" : "Monitor mix"}</h2>
            <div ref={result} className={"grid scroll-mb-2 " + (compact ? "gap-2" : "gap-3")}>
              {editor ? <>
                <DynamicsEditor label="Lead vocal" threshold={threshold} ratio={ratio} step={0.1} disabled={locked}
                  onThresholdLive={setThreshold} onThresholdCommit={value => save({...saved, threshold: value})}
                  onRatioLive={setRatio} onRatioCommit={value => save({...saved, ratio: value})}/>
                <p className="text-label-medium text-on-surface-variant tabular-nums">Saved {saved.threshold.toFixed(1)} dB · {saved.ratio.toFixed(1)}:1</p>
                <Button className="justify-self-start" variant="tonal" disabled={locked} onClick={recall}>Recall dynamics</Button>
              </> : <>
                <DecisionReadout label="Decisions" {...decisions(samples[sample])}/>
                <Choose label="Decision frame" values={["Speech", "Idle", "Boost", "Missing"] as const} value={sample} change={showFrame}/>
                <Button className="justify-self-start" variant="text" onClick={() => showFrame("Speech")}>Restore speech</Button>
              </>}
            </div>
          </div>
        </Scene>
        <div className="grid gap-4">
          <h2 className="text-title-medium">Herald Mix Lab · Simulation</h2>
          {editor ? <div className={row}>
            <Switch checked={locked} onCheckedChange={lock}>Locked</Switch>
            <Switch checked={slow} onCheckedChange={slowDown}>Quarter speed</Switch>
            <Switch checked={still} onCheckedChange={reduce}>Reduced motion</Switch>
          </div> : null}
          <Switch checked={compact} onCheckedChange={condense}>Compact</Switch>
          <p className={note}>{editor ? "Drag the dot horizontally or adjust the ratio below. Hold Shift for fine control. Escape cancels a drag. Arrow keys step by 0.1. Recall twice to reverse." : "Use Tab and Space to change frames. Missing clears all three readings. Idle reports real zeroes."}</p>
          <p className={note}>{editor ? "Both axes run from −60 to 0 dBFS. The dashed line shows equal input and output. This study uses a hard knee." : "Duck is the engine’s depth reading. Ride shows vocal gain in decibels."}</p>
        </div>
      </div>
      <section className="grid gap-4">
        <h2 className="text-headline-small">{editor ? "Locked at unity" : "Partial report"}</h2>
        {editor ? <DynamicsEditor label="Locked example" disabled threshold={0} ratio={1}/> :
          <DecisionReadout label="Partial report" speech="Waiting for the lead vocal microphone" duck="0.00"/>}
      </section>
      <Usage lines={editor ? ['<DynamicsEditor label="Vocal" threshold={db} ratio={ratio}', '  onThresholdLive={setDb} onRatioLive={setRatio} />'] :
        ['<DecisionReadout label="Monitor" speech="Active"', '  duck="0.65" ride="-3.2 dB" />']}/>
    </div>
  </StudyLayout>;
}
