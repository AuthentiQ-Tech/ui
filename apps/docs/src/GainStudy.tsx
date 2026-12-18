import { Button, RollingNumber, Switch } from "@authentiq-tech/web";
import { Fader, Knob } from "@authentiq-tech/web/audio";
import { useEffect, useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Choose, Scene, Usage } from "./StudySamples";

const note = "text-body-medium text-on-surface-variant";
const db = (value: number) => (value > 0 ? "+" : "") + value.toFixed(1).replace("-", "−") + " dB";

const row = "flex flex-wrap items-center gap-4";
const section = "grid min-w-0 gap-4";
type Size = "small" | "default" | "touch";

const travel = {
  linear: { label: "Mix", min: 0, max: 100, initial: 50, step: 1, unit: "%" },
  log: { label: "Frequency", min: 20, max: 20000, initial: 1000, step: 1, unit: "Hz" },
  fader: { label: "Send", min: -60, max: 12, initial: 0, step: 0.5, unit: "dB" },
};

function Sample({ fader, size = "default", taper, label }: {
  fader: boolean; size?: Size; taper: keyof typeof travel; label: string;
}) {
  const { initial, unit, min, max, step } = travel[taper];
  const [value, set] = useState<number>(initial);
  const props = { label, min, max, step, unit, taper, defaultValue: initial, value, onLive: set, onCommit: set };
  return (
    <div data-value-host="" className="grid min-w-0 justify-items-center gap-2">
      {fader ? (
        <>
          <Fader {...props} size={size === "touch" ? "touch" : "default"}
            {...(taper === "fader" ? { ghost: 0 } : {})} />
          <bdi dir="ltr" className="text-center text-title-small tabular-nums text-primary">
            <RollingNumber>{unit === "dB" ? db(value) : value + " " + unit}</RollingNumber>
          </bdi>
        </>
      ) : <Knob {...props} size={size} />}
    </div>
  );
}

function Comparisons({ fader }: { fader: boolean }) {
  return (
    <>
      <section className={section} aria-label="Size comparison">
        <h2 className="text-headline-small">Sizes</h2>
        <p className={note}>{fader
          ? "Default is 44 × 192 px. Touch is 56 × 256 px. The cap center stops 12 px inside either end."
          : "Small, default and touch targets are 48, 64 and 80 px across. Drag up one diameter for the full range."}</p>
        <div className="grid grid-flow-col auto-cols-fr items-end gap-2 py-3">
          {!fader && <Sample fader={false} size="small" taper="linear" label="Small" />}
          <Sample fader={fader} taper={fader ? "fader" : "linear"} label="Default" />
          <Sample fader={fader} size="touch" taper={fader ? "fader" : "linear"} label="Touch" />
        </div>
      </section>
      <section className={section} aria-label="Taper comparison">
        <h2 className="text-headline-small">Travel</h2>
        <p className={note}>Try each control. Linear divides the range evenly. Log gives equal space to each octave.
          The fader taper places 0 dB three quarters of the way from −60 to +12 dB.</p>
        <div className="grid grid-cols-3 items-end gap-1 rounded-extra-large bg-surface-container-low px-1 py-6">
          {(["linear", "log", "fader"] as const).map(taper => (
            <div key={taper} className="grid min-w-0 justify-items-center gap-3">
              <Sample fader={fader} taper={taper} label={travel[taper].label} />
              <span className="text-label-large capitalize text-on-surface-variant">{taper}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

const poses = ["Rest", "Hover", "Press", "Drag", "Release"] as const;

function Feedback({ fader, still }: { fader: boolean; still: boolean }) {
  const [slow, slowDown] = useState(false);
  const [index, step] = useState(0);
  const pose = poses[index] ?? "Rest";
  useEffect(() => {
    if (!index) return;
    const timer = window.setTimeout(() => step((index + 1) % poses.length), slow ? 1800 : 450);
    return () => window.clearTimeout(timer);
  }, [index, slow]);
  const sample = { label: "Preview", value: index >= 3 ? 6 : -6, min: -24, max: 24, unit: "dB", onLive: () => {}, onCommit: () => {} };
  return (
    <section className={section} aria-label="Gesture replay">
      <h2 className="text-headline-small">Motion</h2>
      <div className="flex flex-wrap items-center gap-6 rounded-extra-large bg-surface-container-low p-6">
        <div inert className="gain-frames" data-slow={slow || undefined}>
          <div data-frame={pose}>
            {fader ? <Fader {...sample} taper="linear" ghost={0} /> : <Knob {...sample} />}
          </div>
        </div>
        <div className="grid min-w-0 flex-1 basis-56 gap-4">
          <p className="text-title-medium">{pose}</p>
          <p className={note}>Replay simulates hover, press, drag and release. {fader
            ? "The grip shortens during capture."
            : "The face settles inward during capture."} The value updates immediately.
            {still ? " Feedback changes without transitions." : " Quarter speed slows only this demonstration."}</p>
          <div className={row}>
            <Button className="min-w-36" variant="tonal" onClick={() => step(index ? 0 : 1)}>{index ? "Stop replay" : "Replay gesture"}</Button>
            <Switch checked={slow} onChange={e => slowDown(e.target.checked)}>Quarter speed</Switch>
          </div>
        </div>
      </div>
    </section>
  );
}

export function GainStudy({ fader, ...props }: StudyProps & { fader: boolean }) {
  const initial = fader ? -6 : 3.2;
  const [live, preview] = useState(initial);
  const [saved, save] = useState(initial);
  const [count, record] = useState(0);
  const [long, extend] = useState(false);
  const [compact, pack] = useState(false);
  const [disabled, lock] = useState(false);
  const [touch, enlarge] = useState(false);
  const [size, setSize] = useState<Size>("default");
  const [slowRecall, slow] = useState(false);
  const [ghost, mark] = useState(true);
  const [still, reduce] = useState(false);
  const name = fader ? "Fader" : "Knob";
  const label = fader ? "Trim 1" : "Makeup";
  function commit(value: number) {
    save(value);
    record(n => n + 1);
  }
  function load(value: number) {
    save(value);
    preview(value);
    record(0);
  }
  const shared = { value: live, onLive: preview, onCommit: commit, disabled, max: 24, unit: "dB" };
  const frames = ["Rest", "Hover", "Focus", "Press", "Drag", "Disabled"];
  return <StudyLayout {...props} slug={fader ? "fader" : "knob"}>
    <header className="grid gap-2">
      <p className="text-label-large text-primary">Audio</p>
      <h1 className="text-headline-large sm:text-display-large">{name}</h1>
      <p className={note}>{fader ? "Set the input trim. The reference marks show unity." : "Bring the vocal level back up after compression."}</p>
    </header>
    <div data-density={compact ? "compact" : "default"} data-still={still || undefined} className="grid min-w-0 gap-9">
      <section aria-label="Playground" className="grid min-w-0 gap-7 lg:grid-cols-2">
        <Scene>
          <div role="group" aria-label="Channel" data-value-host="" data-slow={slowRecall || undefined} className="gain-channel grid w-full max-w-sm items-center gap-6 py-6 compact:gap-4">
            {fader
              ? <Fader {...shared} label={label} size={touch ? "touch" : "default"} min={-24} step={0.5} taper="linear" {...(ghost ? { ghost: 0 } : {})}/>
              : <Knob {...shared} size={size} label={label} min={-12} step={0.1}/>}
            <div className="grid min-w-0 gap-4 compact:gap-2">
              <p className="wrap-anywhere text-title-medium">{long ? "Lead vocal · Main auditorium" : "Lead vocal"}</p>
              {["Preview", "Saved"].map((title, i) => <p key={title} className="flex flex-wrap items-baseline justify-between gap-x-2 text-label-medium text-on-surface">
                <span className="grid">
                  <span aria-hidden="true" className="invisible col-start-1 row-start-1">Preview</span>
                  <span className="col-start-1 row-start-1">{title}</span>
                </span>
                <bdi dir="ltr" className={"ms-auto min-w-18 text-end tabular-nums " + (i ? "text-title-small text-on-surface" : "text-title-small text-primary")}><RollingNumber>{db(i ? saved : live)}</RollingNumber></bdi>
              </p>)}
              <p className="text-body-medium">Commits · {count}</p>
            </div>
          </div>
        </Scene>
        <div className="grid min-w-0 content-center gap-4">
          <h2 className="text-title-large">{fader ? "Input trim" : "Makeup gain"}</h2>
          <div className="flex flex-wrap gap-2">
            <Button variant="tonal" onClick={() => load(fader ? -24 : -12)}>Minimum</Button>
            <Button variant="tonal" onClick={() => load(0)}>Unity</Button>
            <Button variant="tonal" onClick={() => load(24)}>Maximum</Button>
          </div>
          {!fader && <Choose label="Knob size" values={["small", "default", "touch"] as const} value={size} change={setSize} />}
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="tonal" onClick={() => load(initial)}>Replay</Button>
            <Button variant="text" onClick={() => load(0)}>Missing value</Button>
            {!fader && <Button variant="text" onClick={() => load(1.5)}>Role preset</Button>}
          </div>
          <div className={row}>
            {fader && <Switch checked={ghost} onChange={e => mark(e.target.checked)}>Unity marks</Switch>}
            {fader && <Switch checked={touch} onChange={e => enlarge(e.target.checked)}>Touch</Switch>}
            <Switch checked={long} onChange={e => extend(e.target.checked)}>Long label</Switch>
            <Switch checked={compact} onChange={e => pack(e.target.checked)}>Compact</Switch>
            <Switch checked={disabled} onChange={e => lock(e.target.checked)}>Disabled</Switch>
            <Switch checked={slowRecall} onChange={e => slow(e.target.checked)}>Slow recall</Switch>
            <Switch checked={still} onChange={e => reduce(e.target.checked)}>Reduced motion</Switch>
          </div>
          <p className={note}>Drag up to increase. Hold Shift for fine movement. Press Escape before release to cancel.
            Use the arrow keys for {fader ? "0.5" : "0.1"} dB steps, Page Up or Down for ten steps and Home or End for the limits.
            Alt-click or double-click to reset. Replay restores the opening mix. Try Minimum then Maximum. Slow recall stretches the move to four times its duration.</p>
        </div>
      </section>
      <Comparisons fader={fader} />
      <section className={section}>
        <h2 className="text-headline-small">States</h2>
        <p className={note}>Simulated feedback from rest through capture. Values follow your hand even with reduced motion.</p>
        <div inert className="gain-frames grid grid-cols-2 items-start justify-items-center gap-x-2 gap-y-6 py-3 sm:grid-cols-3 lg:grid-cols-6">
          {frames.map((frame, i) => {
            const sample = { label: frame, value: [-6, 0, 3, 6, 12, -12][i] ?? 0, disabled: i === 5, onLive: preview, onCommit: commit };
            return <div key={frame} data-frame={frame}>{fader
              ? <Fader {...sample} ghost={0} size={touch ? "touch" : "default"}/>
              : <Knob {...sample} size={size} min={-12} max={24} unit="dB"/>}</div>;
          })}
        </div>
      </section>
      <Feedback fader={fader} still={still} />
    </div>
    <section className="grid gap-3">
      <h2 className="text-headline-small">Herald Mix Lab</h2>
      <p className={note}>This study adapts the {fader ? "channel trim slider" : "compressor makeup slider"}.
        {" "}Missing values use {fader ? "zero" : "the role preset (+1.5 dB here), then zero when both are absent"}. Preview changes locally while you drag.
        Release saves one edit. Escape restores the starting level.</p>
    </section>
    <Usage lines={[`<${name} label="${label}" min={${fader ? -24 : -12}} max={24}`,
      fader ? '  step={0.5} taper="linear" ghost={0}' : '  step={0.1}',
      '  unit="dB" value={live} onLive={preview} onCommit={commit} />']}/>
  </StudyLayout>;
}
