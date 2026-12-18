import { Button, NumberField, Switch } from "@authentiq-tech/web";
import { compressorOutput, createSignal, DecisionReadout, DynamicsEditor, type CompressorPoint, type DecisionFrame } from "@authentiq-tech/web/audio";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Choose, Scene, Usage } from "./StudySamples";

const presets = [{ threshold: -18, ratio: 4 }, { threshold: -36, ratio: 8 }] as const;
const samples = {
  Speech: { speechActive: true, duckDepth: 0.65, vocalRideDb: -3.2 },
  Idle: { speechActive: false, duckDepth: 0, vocalRideDb: 0 },
  Boost: { speechActive: true, duckDepth: 0.08, vocalRideDb: 2.4 },
  Missing: null,
};
const row = "flex flex-wrap items-center gap-3";
const note = "text-body-medium text-on-surface-variant";

export function DynamicsStudy({editor, ...props}: StudyProps & {editor: boolean}) {
  const [compact, condense] = useState(false);
  const [still, reduce] = useState(false);
  const [slow, slowDown] = useState(false);
  const [knee, shape] = useState(0);
  const [playing, play] = useState(false);
  const [missing, lose] = useState(false);
  const [point] = useState(() => createSignal<CompressorPoint | null>(null));
  const [frames] = useState(() => createSignal<DecisionFrame | null>(null));
  const [threshold, setThreshold] = useState(-18);
  const [ratio, setRatio] = useState(4);
  const measure = useEffectEvent((inputDb: number) => {
    point.set({ inputDb, gainDb: compressorOutput(inputDb, threshold, ratio, knee) - inputDb });
  });
  useEffect(() => {
    if (!playing || missing) {
      point.set(null);
      frames.set(null);
      return;
    }
    let tick = 0;
    function publish() {
      const phase = tick++ / 20;
      const depth = (1 + Math.sin(phase * 2)) / 2;
      if (editor) measure(-42 + 38 * depth);
      else frames.set({ speechActive: depth > 0.4, duckDepth: depth, vocalRideDb: 2 - 6 * depth });
    }
    publish();
    const timer = setInterval(publish, 50);
    return () => clearInterval(timer);
  }, [playing, missing, frames, point, editor]);
  const [locked, lock] = useState(false);
  const [sample, choose] = useState<keyof typeof samples>("Speech");
  const [saved, save] = useState<{threshold: number; ratio: number}>(presets[0]);
  const result = useRef<HTMLDivElement>(null);
  const playback = useRef<HTMLDivElement>(null);
  function showMeasurement() {
    const controls = playback.current;
    const target = result.current?.querySelector(editor ? "[data-value-host] svg" : "[role=status]");
    if (!controls || !target) return;
    if (controls.getBoundingClientRect().top < 4 || target.getBoundingClientRect().bottom > window.innerHeight - 4) {
      controls.scrollIntoView({ block: "start" });
    }
  }
  function reveal() {
    const panel = result.current;
    if (!panel) return;
    panel.scrollIntoView({ block: panel.offsetHeight > window.innerHeight ? "end" : "nearest" });
  }
  function showFrame(frame: keyof typeof samples) {
    play(false);
    lose(false);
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
            <div ref={playback} className="flex scroll-mt-2 flex-wrap items-center gap-3">
              <Switch size="sm" aria-label="Live frames" checked={playing} onCheckedChange={value => { play(value); lose(false); showMeasurement(); }}>Live</Switch>
              <Switch size="sm" aria-label="Signal loss" checked={missing} disabled={!playing} onCheckedChange={value => { lose(value); showMeasurement(); }}>Loss</Switch>
            </div>
            <div ref={result} className={"grid scroll-mb-2 " + (compact ? "gap-2" : "gap-3")}>
              {editor ? <>
                <DynamicsEditor label="Lead vocal" threshold={threshold} ratio={ratio} kneeDb={knee} point={point} step={0.1} disabled={locked}
                  onThresholdLive={setThreshold} onThresholdCommit={value => save({...saved, threshold: value})}
                  onRatioLive={setRatio} onRatioCommit={value => save({...saved, ratio: value})}/>
                <p className="text-label-medium text-on-surface-variant tabular-nums">Saved {saved.threshold.toFixed(1)} dB · {saved.ratio.toFixed(1)}:1</p>
                <Button className="justify-self-start" variant="tonal" disabled={locked} onClick={recall}>Recall dynamics</Button>
              </> : <>
                <DecisionReadout label="Decisions" frame={playing ? frames : samples[sample]}/>
                <Choose label="Decision frame" values={["Speech", "Idle", "Boost", "Missing"] as const} value={playing ? null : sample} change={showFrame}/>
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
          {editor && <NumberField size="compact" label="Knee width" className="max-w-40" min={0} max={24} step={0.1}
            unit="dB" value={knee} disabled={locked} onCommit={value => shape(value ?? knee)}/>}
          <Switch checked={compact} onCheckedChange={condense}>Compact</Switch>
          <p className={note}>{editor ? "Drag the dot horizontally or adjust the ratio below. Hold Shift for fine control. Escape cancels a drag. Arrow keys step by 0.1. Recall twice to reverse." : "Use Tab and Space to change frames. Missing clears all three readings. Idle reports real zeroes."}</p>
          <p className={note}>{editor ? "The vertical scale shows output in dBFS. The dashed line is unity. Try a 24 dB knee to soften the bend. Live moves a diamond along the response. Loss clears it." : "Duck shows the depth of ducking. Ride shows vocal gain in decibels. Live updates 20 times a second. Loss clears the frame. Choose a snapshot to stop playback."}</p>
        </div>
      </div>
      <section className="grid gap-4">
        <h2 className="text-headline-small">{editor ? "Locked at unity" : "Partial report"}</h2>
        {editor ? <DynamicsEditor label="Locked example" disabled threshold={0} ratio={1}/> :
          <DecisionReadout label="Partial report" speech="Waiting for the lead vocal microphone" duck="0.00"/>}
      </section>
      {editor ? <section className="grid gap-4">
        <h2 className="text-headline-small">Threshold states</h2>
        <div inert className="grid gap-4 md:grid-cols-3">
          {["Hover", "Focus", "Dragging"].map(state => <div key={state} data-eq-frame={state} className="grid min-w-0 gap-2">
            <h3 className="text-title-small">{state}</h3>
            <DynamicsEditor label={state} threshold={state === "Dragging" ? -60 : -30} kneeDb={12} ratio={8}/>
          </div>)}
        </div>
      </section> : <section className="grid gap-4">
        <h2 className="text-headline-small">Monitor bar</h2>
        <DecisionReadout label="Monitor bar" layout="inline" frame={playing ? frames : samples[sample]} aria-live="off"/>
        <p className={note}>The same frame fits in one row when the bar has room. Narrow bars stack the readings.</p>
      </section>}
      <Usage lines={editor ? ['<DynamicsEditor label="Vocal" threshold={db} ratio={ratio}', '  kneeDb={knee} point={measurements}', '  onThresholdLive={setDb} onRatioLive={setRatio} />'] :
        ['<DecisionReadout label="Monitor" frame={decisions} />']}/>
    </div>
  </StudyLayout>;
}
