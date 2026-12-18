import { Button, Switch } from "@authentiq-tech/web";
import { Fader, Knob } from "@authentiq-tech/web/audio";
import { useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Scene, Usage } from "./StudySamples";

const note = "text-body-medium text-on-surface-variant";
const db = (value: number) => (value > 0 ? "+" : "") + value.toFixed(1).replace("-", "−") + " dB";

export function GainStudy({ fader, ...props }: StudyProps & { fader: boolean }) {
  const initial = fader ? -6 : 3.2;
  const [live, preview] = useState(initial);
  const [saved, save] = useState(initial);
  const [count, record] = useState(0);
  const [long, extend] = useState(false);
  const [compact, pack] = useState(false);
  const [disabled, lock] = useState(false);
  const [touch, enlarge] = useState(false);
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
      <h1 className="text-display-small">{name}</h1>
      <p className={note}>{fader ? "Set the input trim. The two marks show unity." : "Bring the vocal level back up after compression."}</p>
    </header>
    <div data-density={compact ? "compact" : "default"} data-still={still || undefined} className="grid min-w-0 gap-6">
      <Scene>
        <div role="group" aria-label="Channel" className="gain-channel grid w-full max-w-sm items-center gap-6 py-6 compact:gap-4">
          {fader
            ? <Fader {...shared} label={label} size={touch ? "touch" : "default"} min={-24} step={0.5} taper="linear" ghost={0}/>
            : <Knob {...shared} label={label} min={-12} step={0.1}/>}
          <div className="grid min-w-0 gap-4 compact:gap-2">
            <p className="wrap-anywhere text-title-medium">{long ? "Lead vocal · Main auditorium" : "Lead vocal"}</p>
            {["Preview", "Saved"].map((title, i) => <p key={title} className="flex flex-wrap items-baseline justify-between gap-x-2 text-label-medium text-on-surface">
              <span className="grid">
                <span aria-hidden="true" className="invisible col-start-1 row-start-1">Preview</span>
                <span className="col-start-1 row-start-1">{title}</span>
              </span>
              <bdi dir="ltr" className={"ms-auto min-w-18 text-end tabular-nums " + (i ? "text-title-small text-on-surface" : "text-title-small text-primary")}>{db(i ? saved : live)}</bdi>
            </p>)}
            <p className="text-body-medium">Commits · {count}</p>
          </div>
        </div>
      </Scene>
      <div className="flex flex-wrap items-center gap-4">
        <Button variant="tonal" onClick={() => load(initial)}>Replay</Button>
        <Button variant="text" onClick={() => load(0)}>Missing value</Button>
        {fader && <Switch checked={touch} onChange={e => enlarge(e.target.checked)}>Touch</Switch>}
        <Switch checked={long} onChange={e => extend(e.target.checked)}>Long label</Switch>
        <Switch checked={compact} onChange={e => pack(e.target.checked)}>Compact</Switch>
        <Switch checked={disabled} onChange={e => lock(e.target.checked)}>Disabled</Switch>
        <Switch checked={still} onChange={e => reduce(e.target.checked)}>Reduced motion</Switch>
      </div>
      <p className={note}>Drag up to increase. Hold Shift for fine movement. Press Escape before release to cancel.
        Use the arrow keys for {fader ? "0.5" : "0.1"} dB steps, Page Up or Down for ten steps and Home or End for the limits.
        Alt-click or double-click to reset. Replay restores the opening mix.</p>
      <h2 className="text-headline-small">States</h2>
      <p className={note}>Simulated feedback from rest through capture. Values follow your hand even with reduced motion.</p>
      <div inert className="gain-frames flex flex-wrap justify-between gap-6 p-3">
        {frames.map((frame, i) => {
          const sample = { label: frame, value: [-6, 0, 3, 6, 12, -12][i] ?? 0, disabled: i === 5, onLive: preview, onCommit: commit };
          return <div key={frame} data-frame={frame}>{fader
            ? <Fader {...sample} ghost={0} size={touch ? "touch" : "default"}/>
            : <Knob {...sample} min={-12} max={24} unit="dB"/>}</div>;
        })}
      </div>
    </div>
    <section className="grid gap-3">
      <h2 className="text-headline-small">Herald Mix Lab</h2>
      <p className={note}>This study adapts the {fader ? "channel trim slider" : "compressor makeup slider"}.
        {" "}Missing values use {fader ? "zero" : "the role preset, then zero"}. Preview changes locally while you drag.
        Release saves one edit. Escape restores the starting level.</p>
    </section>
    <Usage lines={[`<${name} label="${label}" min={${fader ? -24 : -12}} max={24}`,
      fader ? '  step={0.5} taper="linear" ghost={0}' : '  step={0.1}',
      '  unit="dB" value={live} onLive={preview} onCommit={commit} />']}/>
  </StudyLayout>;
}
