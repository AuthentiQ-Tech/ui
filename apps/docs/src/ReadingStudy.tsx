import { Button, Switch } from "@authentiq-tech/web";
import { createSignal, LevelerReadout, LoudnessMeter } from "@authentiq-tech/web/audio";
import { useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Choose, Scene, Usage } from "./StudySamples";

const samples = {
  Mix: [-15.4, -16.2, -16, -3.2],
  Half: [-30, 0, 0, 0],
  Missing: [NaN, NaN, NaN, 1.5],
  Boost: [-12, -14, -15, 4.8],
} as const;
const note = "text-body-medium text-on-surface-variant";

export function ReadingStudy({ bus, ...props }: StudyProps & { bus: boolean }) {
  const [sample, select] = useState<keyof typeof samples>("Mix");
  const [compact, pack] = useState(false);
  const [still, reduce] = useState(false);
  const [long, extend] = useState(false);
  const [full, expand] = useState(true);
  const [{ momentary, shortTerm, integrated, gain }] = useState(() => ({
    momentary: createSignal<number>(samples.Mix[0]),
    shortTerm: createSignal<number>(samples.Mix[1]),
    integrated: createSignal<number>(samples.Mix[2]),
    gain: createSignal<number>(samples.Mix[3]),
  }));
  function show(next: keyof typeof samples) {
    select(next);
    const [instant, short, average, applied] = samples[next];
    momentary.set(instant);
    shortTerm.set(short);
    integrated.set(average);
    gain.set(applied);
  }
  return (
    <StudyLayout {...props} slug={bus ? "loudness-meter" : "leveler-readout"}>
      <header className="grid gap-2">
        <p className="text-label-large text-primary">Audio</p>
        <h1 className="wrap-anywhere text-headline-large sm:text-display-large">{bus ? "LoudnessMeter" : "LevelerReadout"}</h1>
        <p className={note}>{bus ? "Follow momentary loudness against the longer averages." : "Read the gain applied to each channel. A plus sign means boost."}</p>
      </header>
      <div className="grid min-w-0 gap-9" data-density={compact ? "compact" : "default"} data-still={still || undefined}>
        <section aria-label="Playground" className="grid min-w-0 gap-7 lg:grid-cols-2">
          <Scene>
            {bus ? (
              <LoudnessMeter label={long ? "Stream · Main auditorium broadcast" : "Stream"} momentary={momentary}
                {...(full ? { shortTerm, integrated } : {})} />
            ) : (
              <div className="grid w-full min-w-0 gap-4 compact:gap-2">
                <LevelerReadout label={long ? "Lead vocal · Main auditorium" : "Lead vocal"} value={gain} />
                <LevelerReadout label="Choir" value={2.4} />
                <LevelerReadout label="Piano" value={0} />
              </div>
            )}
          </Scene>
          <div className="grid min-w-0 content-center gap-4">
            <h2 className="text-title-large">Signal</h2>
            <Choose label="Frame" values={["Mix", "Half", "Missing", "Boost"] as const} value={sample} change={show} />
            <div className="flex flex-wrap items-center gap-4">
              {bus && <Switch checked={full} onChange={e => expand(e.target.checked)}>Averages</Switch>}
              <Switch checked={long} onChange={e => extend(e.target.checked)}>Long label</Switch>
              <Switch checked={compact} onChange={e => pack(e.target.checked)}>Compact</Switch>
              <Switch checked={still} onChange={e => reduce(e.target.checked)}>Reduced motion</Switch>
            </div>
            <p className={note}>Use Tab and Space to step through samples. Half sets the bar to −30 LUFS and gain to zero. Missing drops the bus while gain rises. Readings always update directly.</p>
          </div>
        </section>
        <section className="grid min-w-0 gap-4">
          <h2 className="text-headline-small">Broadcast check</h2>
          <p className={note}>Local Lab simulation. Replay sends a cut followed by a boost before the next paint. Radio stays connected.</p>
          <div className="grid min-w-0 gap-5 sm:grid-cols-2">
            <div className="grid min-w-0 gap-3">
              <LoudnessMeter label="Stream bus" momentary={momentary} shortTerm={shortTerm} integrated={integrated} />
              <LevelerReadout label="Vocal gain" value={gain} />
            </div>
            <div className="grid min-w-0 gap-3">
              <LoudnessMeter label="Radio" momentary={-22} shortTerm={-23} integrated={-23.1} />
              <LevelerReadout label="Backup gain" value={NaN} />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => { show("Mix"); show("Missing"); }}>Replay dropout</Button>
            <Button variant="tonal" onClick={() => show("Mix")}>Restore stream</Button>
          </div>
        </section>
        <Usage lines={[bus ? '<LoudnessMeter label="Stream" momentary={-15.4} shortTerm={-16.2} integrated={-16} />' : '<LevelerReadout label="Lead vocal" value={-3.2} />']} />
      </div>
    </StudyLayout>
  );
}
