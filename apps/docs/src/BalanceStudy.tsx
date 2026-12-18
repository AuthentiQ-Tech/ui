import { Button, RollingNumber, Switch } from "@authentiq-tech/web";
import { Pan, ParameterRow, ValueScrubField } from "@authentiq-tech/web/audio";
import { useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Scene, Usage } from "./StudySamples";

const row = "flex flex-wrap items-center gap-4";
const note = "text-body-medium text-on-surface-variant";
const balance = { min: -1, max: 1, step: 0.01 };
const threshold = { min: -60, max: 0, step: 0.1, unit: "dB" };
const frames = ["Rest", "Hover", "Focus", "Pressed", "Dragging", "Disabled"];

function TaperSample({ frequency }: { frequency: boolean }) {
  const initial = frequency ? 1000 : 0;
  const [value, set] = useState(initial);
  const label = frequency ? "Filter · Log" : "Send · Fader";
  return <ParameterRow label={label}>
    <ValueScrubField label={label} taper={frequency ? "log" : "fader"} unit={frequency ? "Hz" : "dB"}
      min={frequency ? 20 : -60} max={frequency ? 20000 : 12} step={frequency ? 1 : 0.5}
      defaultValue={initial} value={value} onLive={set} onCommit={set} />
  </ParameterRow>;
}

export function BalanceStudy({ pan, ...props }: StudyProps & { pan: boolean }) {
  const [saved, save] = useState<number | null>(pan ? -0.35 : -6);
  const [preview, show] = useState<number | null>(null);
  const [commits, count] = useState(0);
  const [sample, choose] = useState(9.9);
  const [slow, slowDown] = useState(false);
  const [still, reduce] = useState(false);
  const [compact, condense] = useState(false);
  const [long, expand] = useState(false);
  const [disabled, lock] = useState(false);
  const accepted = saved ?? 0;
  const value = preview ?? accepted;
  const savedReading = (pan && accepted > 0 ? "+" : "") + accepted.toFixed(pan ? 2 : 1).replace("-", "−") + (pan ? "" : " dB");
  const label = pan ? "Pan" : "Threshold";
  const name = long ? "Lead vocal and backing choir · Main auditorium" : label;
  function recall(next: number | null) {
    show(null);
    save(next);
  }
  const edit = {
    value, disabled, onLive: show, onCancel: () => show(null),
    onCommit(next: number) { recall(next); count(n => n + 1); },
  };
  return <StudyLayout {...props} slug={pan ? "pan" : "value-scrub-field"}>
    <header className="grid min-w-0 gap-2">
      <h1 className="wrap-anywhere text-headline-large sm:text-display-large">{pan ? "Pan" : "ValueScrubField"}</h1>
      <p className={note}>{pan ? "Place the vocal between the left and right speakers." : "Drag the reading to set the compressor threshold."}</p>
    </header>
    <div className="grid min-w-0 gap-9" data-density={compact ? "compact" : "default"} data-slow={slow || undefined} data-still={still || undefined}>
      <section aria-label="Playground" className="grid min-w-0 gap-7 lg:grid-cols-2">
        <Scene>
          <div className="grid w-full max-w-sm gap-6 py-6 compact:gap-4" data-value-host="">
            {pan ? <Pan label={name} {...balance} {...edit} /> :
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="min-w-0 flex-auto wrap-anywhere text-label-large">{name}</span>
                <ValueScrubField className="ms-auto" label={name} {...threshold} {...edit} />
              </div>}
            <div className="flex flex-wrap items-baseline justify-between gap-1 text-label-medium text-on-surface-variant tabular-nums">
              <span className="inline-flex items-baseline gap-1">
                Saved · <bdi dir="ltr" className={pan ? "min-w-9 text-end" : "min-w-15 text-end"}><RollingNumber>{savedReading}</RollingNumber></bdi>
              </span>
              <span className="ms-auto min-w-23 text-end">Commits · {commits}</span>
            </div>
          </div>
        </Scene>
        <div className="grid min-w-0 content-center justify-items-start gap-4">
          <h2 className="text-title-large">{pan ? "Stereo position" : "Rolling digits"}</h2>
          <p className={note}>Hold Shift for fine control. Press Escape during a drag to cancel. Use the arrows to step, Page Up or Down for ten steps and Home or End for the limits.
            {" "}Double-click the {pan ? "handle" : "field"} or Alt-click to reset.</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="tonal" onClick={() => recall(pan ? (value > 0 ? -0.75 : 0.75) : (value < -12 ? -6 : -30))}>
              {pan ? "Recall pan" : "Recall threshold"}
            </Button>
            {pan ? <Button variant="text" onClick={() => recall(0)}>Center</Button> : <>
              <Button variant="text" onClick={() => recall(Math.max(-60, value - 1))}>Decrease</Button>
              <Button variant="text" onClick={() => recall(Math.min(0, value + 1))}>Increase</Button>
            </>}
          </div>
          <div className={row}>
            <Switch checked={slow} onCheckedChange={slowDown}>Quarter speed</Switch>
            <Switch checked={still} onCheckedChange={reduce}>Reduced motion</Switch>
            <Switch checked={compact} onCheckedChange={condense}>Compact</Switch>
            <Switch checked={long} onCheckedChange={expand}>Long label</Switch>
            <Switch checked={disabled} onCheckedChange={lock}>Disabled</Switch>
          </div>
        </div>
      </section>
      <section className="grid gap-3">
        <h2 className="text-title-large">Herald Mix Lab · Local simulation</h2>
        <p className={note}>{pan
          ? "Channel pan runs from −1 to 1 in hundredths. A missing position starts at center."
          : "Scrubbing is a proposed alternative to the inspector slider. Without a channel override or role preset, the threshold starts at 0 dB."}</p>
        <div className={row}>
          <Button variant="outlined" onClick={() => recall(null)}>Load missing value</Button>
          <span className={note}>{saved === null ? "Using fallback" : "Channel value"}</span>
        </div>
      </section>
      <section className="grid gap-4">
        <h2 className="text-title-large">Interaction states · Simulated</h2>
        <div inert className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {frames.map((frame, i) => {
            const props = { label: frame, disabled: frame === "Disabled", onLive: () => {}, onCommit: () => {} };
            return <div key={frame} data-progress-frame={frame}>{pan
              ? <Pan {...balance} {...props} value={(i - 2) * 0.3} />
              : <ParameterRow label={frame}><ValueScrubField {...threshold} {...props} value={-6 * i} /></ParameterRow>}</div>;
          })}
        </div>
      </section>
      {!pan && <section className="grid gap-4">
        <h2 className="text-title-large">Other tapers</h2>
        <TaperSample frequency />
        <TaperSample frequency={false} />
      </section>}
      {!pan &&
      <section aria-label="Decimal places" data-slow={slow || undefined} data-still={still || undefined}
        className="mt-4 grid gap-4 rounded-extra-large bg-surface-container-low p-6">
        <h2 className="text-title-large">Across zero and ten</h2>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <output className="min-w-36 text-end text-headline-medium tabular-nums text-primary">
            <RollingNumber>{(sample > 0 ? "+" : "") + sample.toFixed(1).replace("-", "−") + " dB"}</RollingNumber>
          </output>
          <div className="flex flex-wrap gap-2">
            {[-9.9, 0, 9.9, 10, 10.1].map(n => (
              <Button key={n} variant="tonal" selected={n === sample} onClick={() => choose(n)}>
                {n.toFixed(1).replace("-", "−")}
              </Button>
            ))}
          </div>
        </div>
      </section>
      }
      <Usage lines={[
        pan ? '<Pan label="Pan" min={-1} max={1} step={0.01}' : '<ValueScrubField label="Threshold" min={-60} max={0} step={0.1} unit="dB"',
        "  value={value} onLive={preview} onCommit={finish} onCancel={cancel} />",
      ]}/>
    </div>
  </StudyLayout>;
}
