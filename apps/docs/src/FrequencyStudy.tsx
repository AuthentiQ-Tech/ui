import { Button, NumberField, RollingNumber, Switch } from "@authentiq-tech/web";
import { EqEditor, SpectrumAnalyzer, createSignal, createEqResponse, type EqBand } from "@authentiq-tech/web/audio";
import { useEffect, useRef, useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Scene, Usage } from "./StudySamples";

const initial: EqBand[] = [
  { id: "Low", frequency: 60, gain: 3, q: 0.7 },
  { id: "Body", frequency: 320, gain: -4, q: 1.4 },
  { id: "Presence", frequency: 4000, gain: 5, q: 2 },
];
function spectrum(phase: number) {
  return Array.from({ length: 2049 }, (_, i) => {
    const x = i / 2048;
    return -53 + Math.sin(Math.PI * x ** 0.6) * (32 + 7 * Math.cos(x * 25 + phase) + 5 * Math.sin(x * 74 - phase));
  });
}
const note = "text-body-medium text-on-surface-variant";
const row = "flex flex-wrap items-center gap-3";

export function FrequencyStudy({ eq, ...props }: StudyProps & { eq: boolean }) {
  const preview = useRef<HTMLDivElement>(null);
  const [bands, update] = useState(initial);
  const [active, select] = useState("Low");
  const [saved, save] = useState(initial);
  const [cancelled, cancel] = useState(0);
  const [filter, enable] = useState(false);
  const [cutoff, tune] = useState(80);
  const [overlay, show] = useState(false);
  const [snap, remember] = useState<EqBand[] | null>(null);
  const [locked, lock] = useState(false);
  const [compact, condense] = useState(false);
  const [still, reduce] = useState(false);
  const [slow, slowDown] = useState(false);
  const [running, play] = useState(false);
  const [loss, lose] = useState(false);
  const [bins] = useState(() => createSignal<readonly number[]>(spectrum(0)));
  useEffect(() => {
    if (loss) return bins.set([]);
    let phase = 0;
    bins.set(spectrum(phase));
    if (!running) return;
    const timer = setInterval(() => bins.set(spectrum(phase += 0.3)), 1000 / 15);
    return () => clearInterval(timer);
  }, [bins, running, loss]);
  const current = bands.find(b => b.id === active);
  const committed = saved.find(b => b.id === active);
  const highPassHz = filter ? cutoff : 0;
  const response = createEqResponse(bands, highPassHz);
  const pre = overlay ? spectrum(0) : undefined;
  const post = pre?.map((db, i) => db + response(i * 48000 / 4096));
  function recall(next: EqBand[], id = next[0]?.id ?? "") {
    update(next);
    save(next);
    select(id);
  }
  function replace(list: EqBand[], next: EqBand) {
    return list.map(b => b.id === next.id ? next : b);
  }
  const available = initial.find(b => !bands.some(item => item.id === b.id));
  const title = eq ? "EqEditor" : "SpectrumAnalyzer";
  return <StudyLayout {...props} slug={eq ? "eq-editor" : "spectrum-analyzer"}>
    <header className="grid gap-2">
      <h1 className="wrap-anywhere text-headline-large sm:text-display-large">{title}</h1>
      <p className={note}>{eq ? "Shape a vocal with three parametric bands and a high-pass filter." : "Watch the vocal spectrum from low to high frequencies."}</p>
    </header>
    <div data-density={compact ? "compact" : "default"} data-slow={slow || undefined} data-still={still || undefined} className="grid min-w-0 gap-8">
      <div role="region" aria-label="Playground" className={eq ? "grid min-w-0 items-center gap-7 lg:grid-cols-3" : "grid min-w-0 items-center gap-7 lg:grid-cols-2"}>
        <div className={eq ? "min-w-0 lg:col-span-2" : "min-w-0"}><Scene>
          <div data-value-host="" ref={preview} className={compact ? "grid w-full min-w-0 gap-3 py-6" : "grid w-full min-w-0 gap-4 py-6"}>
            <div className="flex justify-between gap-2 text-label-large">
              <span>Lead vocal</span>
              <span className="text-primary tabular-nums">{eq ? "48 kHz" : loss ? "No signal" : "Post EQ"}</span>
            </div>
            {eq ? <EqEditor label="Vocal EQ" bands={bands} activeId={active} disabled={locked}
              highPassHz={highPassHz} onHighPassLive={tune} {...(pre && post ? { pre, post } : {})} onActiveChange={select}
              onEditLive={band => update(list => replace(list, band))}
              onEditCancel={() => cancel(n => n + 1)}
              onEditCommit={band => save(list => replace(list, band))}/> :
              <SpectrumAnalyzer label={loss ? "Vocal spectrum unavailable" : "Vocal spectrum"} bins={bins}/>}
            <div className="flex justify-between text-label-medium tabular-nums text-on-surface-variant">
              {eq ? <><span>Response at 1 kHz</span><span className="aq-reading-slot" data-measure="-120.0 dB"><RollingNumber key={cancelled}>{response(1000).toFixed(1) + " dB"}</RollingNumber></span></> : <><span>Range</span><span>−60 to 0 dBFS</span></>}
            </div>
            {eq ? <div className={row}>
            <Button size="xs" variant="tonal" disabled={locked || !current} onClick={() => {
              const next = bands.map(b => ({ ...b, gain: -b.gain }));
              update(next);
              save(next);
            }}>Invert gains</Button>
            <Button size="xs" variant="tonal" disabled={locked || !available || !!snap} onClick={() => {
              if (available) recall([...bands, { id: available.id, frequency: 1000, gain: 0, q: 1 }], available.id);
            }}>Add band</Button>
            <Button size="xs" variant="text" disabled={locked || !current || !!snap} onClick={() => recall(bands.filter(b => b.id !== active))}>Remove band</Button>
            </div> :
            <Button variant="tonal" onClick={() => lose(!loss)}>{loss ? "Restore signal" : "Drop signal"}</Button>}
          </div>
        </Scene></div>
        <section className="grid gap-4">
          <h2 className="text-headline-small">{eq ? "Band controls" : "Signal controls"}</h2>
          <div className={row}>
            {eq ? <>
              <Switch checked={!!snap} disabled={locked} onCheckedChange={value => {
                remember(value ? bands : null);
                recall(value ? initial.map(b => b.id === "Body" ? { ...b, frequency: 62, gain: 3 } : b) : snap ?? initial);
                preview.current?.scrollIntoView({ block: "nearest" });
              }}>Adjacent bands</Switch>
              <Switch checked={overlay} onCheckedChange={show}>Pre / post</Switch>
              <Switch checked={locked} onCheckedChange={lock}>Locked</Switch>
              <Switch checked={slow} onCheckedChange={slowDown}>Quarter speed</Switch>
              <Switch checked={still} onCheckedChange={reduce}>Reduced motion</Switch>
            </> : <Switch checked={running} onCheckedChange={value => { play(value); preview.current?.scrollIntoView({ block: "nearest" }); }}>Live bins</Switch>}
            <Switch checked={compact} onCheckedChange={condense}>Compact</Switch>
          </div>
          <p className={note}>{eq ? "Drag across for frequency and up for gain. Alt-drag vertically or scroll over a band to change Q. Pick a number to reach overlapping bands." :
            "Start live bins, drop the signal and restore it. The loudest bin in each column sets its height."}</p>
          {eq && <>
            <p className={note}>Saved gain · <span className="aq-reading-slot" data-measure="-12.0 dB"><RollingNumber key={active}>{committed ? committed.gain.toFixed(1) + " dB" : "—"}</RollingNumber></span></p>
            <div className="flex flex-wrap items-center gap-3">
              <Switch checked={filter} disabled={locked} onCheckedChange={enable}>High-pass</Switch>
              <NumberField label="Cutoff" className="max-w-32" size="compact" unit="Hz" value={cutoff} min={10} max={2000} step={1}
                disabled={locked || !filter} onCommit={v => tune(v ?? cutoff)}/>
            </div>
            <Button variant="tonal" disabled={locked} onClick={() => { remember(null); recall(initial); enable(false); tune(80); }}>Restore vocal</Button>
          </>}
        </section>
      </div>
      {eq && <section className="grid gap-3">
        <h2 className="text-headline-small">Reading the curve</h2>
        <p className={note}>Each dot sets one filter. The line shows their combined response from 20 Hz to 20 kHz. Boosts add together, and cuts can cancel them. A higher Q narrows the affected range. The darker horizontal guide marks zero gain.</p>
        <p className={note}>Try a narrow boost at 1 kHz, then widen it by lowering Q. Turn on Pre / post to compare simulated input (neutral) and output (tertiary) from −90 to 0 dBFS. Enable High-pass and drag the square sideways to roll off lows. Cutoffs below 20 Hz stay at the left edge.</p>
        <h3 className="text-title-medium">Keyboard and precision</h3>
        <p className={note}>Tab to a band. Left and right change frequency, up and down change gain, and Page Up and Page Down adjust Q. Hold Shift for fine control. Home and End reach ±12 dB. Escape cancels an edit. Double-click resets gain. Enter or leaving a field applies its value.</p>
      </section>}
      <section className="grid min-w-0 gap-4">
        <h2 className="text-headline-small">Herald Mix Lab · Local simulation</h2>
        <p className={note}>{eq ? "Channel gain overrides the role preset. Clear the override to restore the role settings." :
          "Only frames for the selected channel reach the inspector. Choir has no matching frame."}</p>
        <Inspector eq={eq}/>
      </section>
      <section className="grid min-w-0 gap-4">
        <h2 className="text-headline-small">States · Simulated</h2>
        <div inert className="grid min-w-0 gap-4 sm:grid-cols-3">
          {(eq ? ["Rest", "Hover", "Focus", "Pressed", "Dragging", "Locked"] : ["Quiet", "Peak", "Missing"]).map(frame =>
            <div key={frame} data-eq-frame={frame} className="grid min-w-0 gap-2 text-label-large">
              {frame}
              {eq ? <EqEditor label={frame} disabled={frame === "Locked"}
                bands={[{ id: "Air", frequency: 700, gain: frame === "Dragging" ? 12 : 0 }]}/> :
                <SpectrumAnalyzer label={frame} bins={frame === "Missing" ? [] : spectrum(0).map((bin, i) => frame === "Quiet" ? bin / 4 - 43 : i === 2048 ? 0 : bin)}/>}
            </div>)}
        </div>
      </section>
      <Usage lines={eq ? ['<EqEditor label="Vocals" bands={bands}', '  onEditLive={preview} onEditCommit={save} />'] : ['<SpectrumAnalyzer label="Vocals" bins={bins} />']}/>
    </div>
  </StudyLayout>;
}

function Inspector({ eq }: { eq: boolean }) {
  const plot = useRef<HTMLDivElement>(null);
  const [other, change] = useState(false);
  const [gain, set] = useState<number | null>(null);
  const [saved, save] = useState<number | null>(null);
  return <>
    <div ref={plot} className="min-w-0">
    {eq ? <EqEditor label="Channel override" bands={[{ id: "Low peak", frequency: 120, gain: gain ?? saved ?? 2 }]}
      onBandLive={(_, value) => set(value)} onBandCancel={() => set(null)} onBandCommit={(_, value) => { set(null); save(value); }}/> :
      <SpectrumAnalyzer label={other ? "Choir unavailable" : "Pulpit post EQ"} bins={other ? [] : [...spectrum(1), 0]}/>}
    </div>
    <p role="status" className={note}>{eq ? saved === null ? "Role · 2.0 dB" : "Channel · " + saved.toFixed(1) + " dB" :
      other ? "Choir · No signal" : "Pulpit · 0 dBFS"}</p>
    <div className={row}>{eq ? <Button variant="tonal" onClick={() => { set(null); save(null); plot.current?.scrollIntoView({ block: "nearest" }); }}>Clear override</Button> :
      <Button variant="tonal" className="min-w-36" onClick={() => { change(!other); plot.current?.scrollIntoView({ block: "nearest" }); }}>{other ? "Select Pulpit" : "Select Choir"}</Button>}</div>
  </>;
}
