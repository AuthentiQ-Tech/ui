import { Button, Switch } from "@authentiq-tech/web";
import { ParameterRow, TransportToggles, ValueScrubField } from "@authentiq-tech/web/audio";
import { useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Scene, Usage } from "./StudySamples";

const range = { min: -60, max: 0, step: 0.1, unit: "dB" };
const row = "flex flex-wrap items-center gap-4";
const note = "text-body-medium text-on-surface-variant";
const noop = () => {};
const mixed = [{ enabled: true, bypass: false }, { enabled: false, bypass: true }];

function LinkedStrip() {
  const [channels, write] = useState(mixed);
  const [solo, monitor] = useState(false);
  return <div data-linked-strip="" className="flex flex-wrap items-center gap-3">
    <div className="flex w-24 justify-center rounded-medium bg-surface-container-low p-1">
      <TransportToggles label="Linked pair" className="justify-center" mute={channels.some(c => !c.enabled)}
        bypass={channels.some(c => c.bypass)} solo={solo}
        onMuteChange={mute => write(channels.map(c => ({ ...c, enabled: !mute })))}
        onBypassChange={bypass => write(channels.map(c => ({ ...c, bypass })))}
        onSoloChange={monitor} />
    </div>
    <div role="status" className="grid w-45 max-w-full gap-1 text-label-large tabular-nums">
      {channels.map((c, i) => <span key={i}>Ch {i + 1} · {c.enabled ? "On" : "Muted"} · {c.bypass ? "Bypassed" : "Processing"}</span>)}
      <span>Monitor · {solo ? "Channel 1" : "Stream"}</span>
    </div>
    <Button variant="outlined" onClick={() => { write(mixed); monitor(false); }}>Restore pair</Button>
  </div>;
}

export function StripControlStudy({ parameter, ...props }: StudyProps & { parameter: boolean }) {
  const [compact, condense] = useState(false);
  const [long, extend] = useState(false);
  const [disabled, lock] = useState(false);
  const [slow, slowDown] = useState(false);
  const [still, reduce] = useState(false);
  const [saved, save] = useState<number | null>(-10);
  const [draft, preview] = useState<number | null>(null);
  const [frequency, tune] = useState(9999.9);
  const [mute, silence] = useState(false);
  const [solo, isolate] = useState(true);
  const [bypass, skip] = useState(false);
  const [linked, link] = useState(true);
  const name = parameter ? "Glue threshold" : "Lead vocal";
  const label = long ? name + " · Main auditorium and backing choir" : name;
  const accepted = saved ?? range.min;
  function recall(value: number | null) {
    preview(null);
    save(value);
  }
  const frames = ["Rest", "Hover", "Focus", "Pressed", parameter ? "Dragging" : "Selected", "Disabled"];
  return <StudyLayout {...props} slug={parameter ? "parameter-row" : "transport-toggles"}>
    <header className="grid min-w-0 gap-2">
      <h1 className="wrap-anywhere text-headline-large sm:text-display-large">{parameter ? "ParameterRow" : "TransportToggles"}</h1>
      <p className={note}>{parameter ? "Compare the live threshold with the saved setting." : "Mute, solo, bypass processing or link a stereo pair."}</p>
    </header>
    <div data-strip-study="" data-slow={slow || undefined} data-density={compact ? "compact" : "default"} data-still={still || undefined} className="grid min-w-0 gap-9">
      <section aria-label="Playground" className="grid min-w-0 gap-7 lg:grid-cols-2">
        <Scene>
          <div className="grid w-full min-w-0 max-w-sm gap-5 py-6">
            {parameter ? (
              <ParameterRow label={label} valueLabel="Saved" value={accepted.toFixed(1).replace("-", "−") + " dB"}>
                <ValueScrubField {...range} label={label} value={draft ?? accepted} defaultValue={-10} disabled={disabled}
                  onLive={preview} onCommit={recall} onCancel={() => preview(null)} />
              </ParameterRow>
            ) : <>
              <span className="wrap-anywhere text-center text-title-medium">{label}</span>
              <TransportToggles label={label} className="justify-self-center" disabled={disabled}
                mute={mute} solo={solo} bypass={bypass} linked={linked}
                onMuteChange={silence} onSoloChange={isolate} onBypassChange={skip} onLinkedChange={link}/>
            </>}
            <Button className={parameter ? "justify-self-start" : "justify-self-center"} variant="tonal" disabled={disabled}
              onClick={() => parameter ? recall(accepted === -10 ? -9.9 : -10) : silence(!mute)}>
              {parameter ? "Recall threshold" : "Toggle mute"}
            </Button>
          </div>
        </Scene>
        <div className="grid min-w-0 content-center gap-4">
          <h2 className="text-title-large">{parameter ? "Preview and commit" : "Channel actions"}</h2>
          <p className={note}>{parameter
            ? "Drag to preview. Release to save or press Escape to cancel. Use the arrows for 0.1 dB steps. Double-click to reset. Recall switches between −10.0 and −9.9 dB."
            : "Tab between actions and press Space or Enter. Toggle mute twice to reverse the speaker animation. Each action keeps its own state."}</p>
          <div className={row}>
            {parameter && <Switch checked={slow} onCheckedChange={slowDown}>Quarter speed</Switch>}
            <Switch checked={compact} onCheckedChange={condense}>Compact</Switch>
            <Switch checked={long} onCheckedChange={extend}>Long label</Switch>
            <Switch checked={disabled} onCheckedChange={lock}>Disabled</Switch>
            <Switch checked={still} onCheckedChange={reduce}>Reduced motion</Switch>
          </div>
        </div>
      </section>
      <section className="grid gap-4">
        <h2 className="text-title-large">Herald Mix Lab · Local simulation</h2>
        {parameter ? <>
          <p className={note}>The mix inspector uses a slider. This scrub field uses the same minimum when the glue threshold is missing.</p>
          <div className={row}>
            <Button variant="outlined" onClick={() => recall(null)}>Load missing value</Button>
            <span role="status" className="w-40 max-w-full text-label-large tabular-nums">{saved === null ? "Fallback · −60.0 dB" : "Stored value"}</span>
          </div>
        </> : <>
          <p className={note}>Mute and bypass affect both channels. Solo monitors the first channel. Press Solo again to return to the stream. Link above is a separate library action.</p>
          <LinkedStrip />
        </>}
      </section>
      {parameter && <section aria-label="Wide reading" className="grid gap-4">
        <h2 className="text-title-large">Reserve the widest reading</h2>
        <p className={note}>Switch between 9999.9 Hz and 10000.0 Hz. The row reserves space for 20000.0 Hz, including the unit.</p>
        <ParameterRow label="Filter cutoff" value={frequency.toFixed(1) + " Hz"} valueMeasure="20000.0 Hz">
          <Button variant="tonal" onClick={() => tune(frequency < 10000 ? 10000 : 9999.9)}>Recall</Button>
        </ParameterRow>
      </section>}
      <section className="grid gap-4">
        <h2 className="text-title-large">Interaction states · Simulated</h2>
        <div inert className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {frames.map(frame => <div key={frame} data-strip-frame={frame} data-progress-frame={frame} className={parameter ? row : "grid content-start gap-2"}>
            {parameter ? <ParameterRow label={frame}>
              <ValueScrubField {...range} label={frame} value={-10} disabled={frame === "Disabled"} onLive={noop} onCommit={noop}/>
            </ParameterRow> : <>
              <span className="w-full text-label-large">{frame}</span>
              <TransportToggles label={frame} mute={frame === "Selected"} solo={frame === "Selected"}
                bypass={frame === "Selected"} linked={frame === "Selected"}
                disabled={frame === "Disabled"} onMuteChange={noop} onSoloChange={noop}
                onBypassChange={noop} onLinkedChange={noop}/>
            </>}
          </div>)}
        </div>
      </section>
      <Usage lines={parameter ? ['<ParameterRow label="Threshold">', '  <ValueScrubField label="Threshold" min={-60} max={0} step={0.1}', '    unit="dB" value={value} onLive={preview} onCommit={save} />', '</ParameterRow>']
        : ['<TransportToggles label="Lead vocal" mute={mute} solo={solo}', '  onMuteChange={setMute} onSoloChange={setSolo} />']} />
    </div>
  </StudyLayout>;
}
