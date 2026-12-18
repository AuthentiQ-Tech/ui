import { Button, Switch } from "@authentiq-tech/web";
import { EqEditor, SpectrumAnalyzer, createSignal } from "@authentiq-tech/web/audio";
import { useEffect, useRef, useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Scene, Usage } from "./StudySamples";

const initial = [
  { id: "Low", frequency: 60, gain: 3 },
  { id: "Body", frequency: 320, gain: -4 },
  { id: "Presence", frequency: 4000, gain: 5 },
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
  const [saved, save] = useState(3);
  const [close, group] = useState(false);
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
  const shown = bands.map(b => close && b.id === "Body" ? { ...b, frequency: 62 } : b);
  const current = shown.find(b => b.id === active)!;
  const title = eq ? "EqEditor" : "SpectrumAnalyzer";
  return <StudyLayout {...props} slug={eq ? "eq-editor" : "spectrum-analyzer"}>
    <header className="grid gap-2">
      <h1 className="wrap-anywhere text-headline-large sm:text-display-large">{title}</h1>
      <p className={note}>{eq ? "Adjust the gain of each vocal band." : "Watch the vocal spectrum from low to high frequencies."}</p>
    </header>
    <div data-density={compact ? "compact" : "default"} data-slow={slow || undefined} data-still={still || undefined} className="grid min-w-0 gap-8">
      <div role="region" aria-label="Playground" className="grid min-w-0 items-center gap-7 lg:grid-cols-2">
        <Scene>
          <div ref={preview} className={compact ? "grid w-full min-w-0 gap-3 py-6" : "grid w-full min-w-0 gap-4 py-6"}>
            <div className="flex justify-between gap-2 text-label-large">
              <span>{eq ? current.id : "Lead vocal"}</span>
              <span className="text-primary tabular-nums">{eq ? current.frequency + " Hz" : loss ? "No signal" : "Post EQ"}</span>
            </div>
            {eq ? <EqEditor label="Vocal EQ" bands={shown} disabled={locked}
              onFocus={e => select(e.target.getAttribute("aria-label")!)}
              onBandLive={(id, gain) => { select(id); update(list => list.map(b => b.id === id ? { ...b, gain } : b)); }}
              onBandCommit={(_, gain) => save(gain)}/> :
              <SpectrumAnalyzer label={loss ? "Vocal spectrum unavailable" : "Vocal spectrum"} bins={bins}/>}
            <div className="flex justify-between text-label-medium tabular-nums text-on-surface-variant">
              {eq ? <><span>Gain</span><span>{current.gain.toFixed(1)} dB</span></> : <><span>Range</span><span>−60 to 0 dBFS</span></>}
            </div>
            {eq ? <Button variant="tonal" disabled={locked} onClick={() => {
              update(bands.map(b => ({ ...b, gain: -b.gain }))); save(-current.gain);
            }}>Invert gains</Button> :
            <Button variant="tonal" onClick={() => lose(!loss)}>{loss ? "Restore signal" : "Drop signal"}</Button>}
          </div>
        </Scene>
        <section className="grid gap-4">
          <h2 className="text-headline-small">{eq ? "Band controls" : "Signal controls"}</h2>
          <div className={row}>
            {eq ? <>
              <Switch checked={close} onCheckedChange={value => { group(value); preview.current?.scrollIntoView({ block: "nearest" }); }}>Adjacent bands</Switch>
              <Switch checked={locked} onCheckedChange={lock}>Locked</Switch>
              <Switch checked={slow} onCheckedChange={slowDown}>Quarter speed</Switch>
              <Switch checked={still} onCheckedChange={reduce}>Reduced motion</Switch>
            </> : <Switch checked={running} onCheckedChange={value => { play(value); preview.current?.scrollIntoView({ block: "nearest" }); }}>Live bins</Switch>}
            <Switch checked={compact} onCheckedChange={condense}>Compact</Switch>
          </div>
          <p className={note}>{eq ? "Tab to a band. Use arrows for 1 dB or Shift and arrows for 0.1 dB. Drag vertically and press Escape to cancel. Double-click to reset." :
            "Start live bins, drop the signal and restore it. The loudest bin in each column sets its height."}</p>
          {eq && <p className={note}>Last commit · {saved.toFixed(1)} dB</p>}
        </section>
      </div>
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
                <SpectrumAnalyzer label={frame} bins={frame === "Missing" ? [] : [-51, -47, frame === "Peak" ? 0 : -52]}/>}
            </div>)}
        </div>
      </section>
      <Usage lines={eq ? ['<EqEditor label="Vocals" bands={bands}', '  onBandLive={preview} onBandCommit={save} />'] : ['<SpectrumAnalyzer label="Vocals" bins={bins} />']}/>
    </div>
  </StudyLayout>;
}

function Inspector({ eq }: { eq: boolean }) {
  const [other, change] = useState(false);
  const [gain, set] = useState<number | null>(null);
  const [saved, save] = useState<number | null>(null);
  return <>
    {eq ? <EqEditor label="Channel override" bands={[{ id: "Low frequency shelf", frequency: 20, gain: gain ?? 2 }]}
      onBandLive={(_, value) => set(value)} onBandCommit={(_, value) => save(value)}/> :
      <SpectrumAnalyzer label={other ? "Choir unavailable" : "Pulpit post EQ"} bins={other ? [] : [-60, -28, -14, -35, -45, 0]}/>}
    <p role="status" className={note}>{eq ? saved === null ? "Role · 2.0 dB" : "Channel · " + saved.toFixed(1) + " dB" :
      other ? "Choir · No signal" : "Pulpit · 0 dBFS"}</p>
    <div className={row}>{eq ? <Button variant="tonal" onClick={() => { set(null); save(null); }}>Clear override</Button> :
      <Button variant="tonal" onClick={() => change(!other)}>{other ? "Select Pulpit" : "Select Choir"}</Button>}</div>
  </>;
}
