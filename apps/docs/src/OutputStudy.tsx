import { Button, Dialog, Switch } from "@authentiq-tech/web";
import { BusSection, createSignal, MonitorControls } from "@authentiq-tech/web/audio";
import { useEffect, useRef, useState } from "react";
import { BroadcastStudy } from "./BroadcastStudy";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Choose, Scene, Usage } from "./StudySamples";

const row = "flex flex-wrap items-center gap-3";
const note = "text-body-medium text-on-surface-variant";
const taps = ["Stream", "Radio"] as const;

export function OutputStudy({monitor, ...props}: StudyProps & {monitor: boolean}) {
  const [compact, condense] = useState(false);
  const [live, play] = useState(false);
  const [lost, lose] = useState(false);
  const [locked, lock] = useState(false);
  const [tap, select] = useState<typeof taps[number]>("Stream");
  const [cardLevel, setCardLevel] = useState(-20);
  const [level, preview] = useState(-20);
  const [saved, save] = useState(-20);
  const [muted, mute] = useState(false);
  const [open, calibrate] = useState(false);
  const [reset, clear] = useState(0);
  const [stream] = useState(() => createSignal(-18));
  const [peak] = useState(() => createSignal(-6));
  const listening = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (lost) {
      stream.set(NaN);
      peak.set(NaN);
      return;
    }
    stream.set(-18);
    peak.set(-6);
    if (!live) return;
    let tick = 0;
    const timer = setInterval(() => {
      const db = -18 + 5 * Math.sin(++tick / 5);
      stream.set(db);
      peak.set(db + 11);
    }, 50);
    return () => clearInterval(timer);
  }, [live, lost, stream, peak]);

  function reveal() {
    // A second input can toggle telemetry during a captured level edit.
    if (listening.current?.contains(document.activeElement)) return;
    panel.current?.scrollIntoView({block:"nearest"});
  }
  function clip() {
    peak.set(0);
    peak.set(-6);
    reveal();
  }
  const buses = <BusSection label="Output levels" buses={[
    {id:"stream", name:"Stream", level:stream, peak, resetKey:reset},
    {id:"radio", name:"Radio", level:-24, peak:-10},
  ]}/>;
  const controls = <div ref={listening} className="grid min-w-0 scroll-m-2 gap-4">
    <Choose label="Monitor source" values={taps} value={tap} change={select}/>
    <MonitorControls label="Headphones" level={level} levelStep={0.5} maxLevel={12} defaultLevel={-20}
      onLevelLive={preview} onLevelCommit={value => {
        save(value);
        listening.current?.scrollIntoView({block:"nearest"});
      }} muted={muted} onMutedChange={mute}
      onCalibrate={() => calibrate(true)} disabled={locked}/>
    <p className="text-label-medium tabular-nums text-on-surface-variant">Saved {saved.toFixed(1)} dB</p>
  </div>;
  const playback = <div className={row}>
    <Switch checked={live} onCheckedChange={v => {play(v); reveal();}}>Live</Switch>
    <Switch checked={lost} onCheckedChange={v => {lose(v); reveal();}}>Loss</Switch>
  </div>;
  return <StudyLayout {...props} slug={monitor ? "monitor-controls" : "bus-section"}>
    <header className="grid gap-2">
      <h1 className="wrap-anywhere text-headline-large sm:text-display-large">{monitor ? "MonitorControls" : "BusSection"}</h1>
      <p className={note}>{monitor ? "Choose a source and adjust the headphone level." : "Compare output levels and check for brief overloads."}</p>
    </header>
    <div data-density={compact ? "compact" : "default"} className="grid min-w-0 gap-8">
      <div role="region" aria-label="Playground" className="grid min-w-0 items-center gap-7 lg:grid-cols-2">
        <Scene>
          <div className="grid w-full min-w-0 max-w-sm gap-4">
            {monitor && <h2 className="text-title-medium">Headphones</h2>}
            {monitor && controls}
            <div ref={panel} className="grid min-w-0 scroll-m-2 gap-3">
              {playback}
              {buses}
            </div>
            {!monitor && <div className={row}>
              <Button variant="tonal" disabled={lost} onClick={clip}>Clip</Button>
              <Button variant="text" onClick={() => {clear(n => n + 1); reveal();}}>Reset clip</Button>
            </div>}
          </div>
        </Scene>
        <div className="grid gap-4">
          <h2 className="text-title-medium">Herald Mix Lab · Simulation</h2>
          <div className={row}>
            <Switch checked={compact} onCheckedChange={condense}>Compact</Switch>
            {monitor && <Switch checked={locked} onCheckedChange={lock}>Lock level and actions</Switch>}
          </div>
          <p className={note}>Live sends simulated levels and peaks at 20 Hz. Loss interrupts Stream alone. Radio stays at −24 dBFS.</p>
          <p className={note}>{monitor ? "Drag horizontally. Hold Shift for fine control or press Escape to cancel. Arrows save half-decibel steps. Double-click to reset to −20 dB. Mute affects listening only." : "Use Tab and Space to trigger a peak at 0 dBFS. The peak line holds for 1.5 seconds. The red cap stays until you reset it."}</p>
        </div>
      </div>
      {monitor ? <section className="grid min-w-0 gap-3">
        <h2 className="text-headline-small">Monitor card</h2>
        <p className={note}>Drag to preview locally. Release to save or press Escape to keep the previous level.</p>
        <div className="grid max-w-sm gap-3 rounded-large bg-surface-container-low p-4">
          <MonitorControls label="Card level" level={cardLevel} defaultLevel={-20} maxLevel={12} levelStep={0.5}
            onLevelCommit={setCardLevel}/>
          <p className="text-label-medium text-on-surface-variant tabular-nums">Card saved {cardLevel.toFixed(1)} dB</p>
        </div>
      </section> : <BroadcastStudy/>}
      {monitor ? <section className="grid gap-4">
        <h2 className="text-headline-small">Monitor states</h2>
        <div inert className="grid gap-5 md:grid-cols-3">
          {["Hover", "Focus", "Pressed", "Dragging", "Muted", "Disabled"].map(state =>
            <div key={state} data-progress-frame={state} className="grid gap-2">
              <h3 className="text-title-small">{state}</h3>
              <MonitorControls label={state} level={state === "Dragging" ? -60 : -12} muted={state === "Muted"} onLevelLive={() => {}} disabled={state === "Disabled"} onMutedChange={mute}/>
            </div>)}
        </div>
      </section> : <section className="grid gap-4">
        <h2 className="text-headline-small">Other outputs</h2>
        <BusSection label="Backup" buses={[{id:"backup", name:"International broadcast return", level:NaN}]}/>
        <BusSection label="Auxiliary" buses={[]}/>
      </section>}
      <Dialog solid open={open} onOpenChange={calibrate} title="Calibrate headphones">
        Calibration needs a desktop connection. This simulation sends no audio.
      </Dialog>
      <Usage lines={monitor ? ['<MonitorControls label="Headphones" level={level}', '  maxLevel={12} levelStep={0.5} defaultLevel={-20}', '  onLevelLive={preview} onLevelCommit={save}', '  muted={muted} onMutedChange={mute} />'] :
        ['<BusSection label="Outputs" buses={[', '  { id: "main", name: "Main", level, peak },', ']} />']}/>
    </div>
  </StudyLayout>;
}
