import { Button, Switch } from "@authentiq-tech/web";
import { createSignal, LevelerReadout, LoudnessMeter } from "@authentiq-tech/web/audio";
import { useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Choose, Scene, Usage } from "./StudySamples";

const mix = [-15.4, -16.2, -16] as const;
const offline = [NaN, NaN, NaN] as const;
const cut = -3.2;
const samples = {
  Mix: [...mix, cut],
  Half: [-30, 0, 0, cut],
  Zero: [0, -12, -16, cut],
  Below: [-72, -43, -23, cut],
  Above: [1.2, -6, -14, cut],
  Neutral: [...mix, 0],
  Boost: [...mix, 4.8],
  "Near zero": [...mix, -0.01],
  Missing: [...offline, cut],
  Dropout: [...offline, 1.5],
} as const;
type Sample = keyof typeof samples;
const note = "text-body-medium text-on-surface-variant";

export function ReadingStudy({ bus, ...props }: StudyProps & { bus: boolean }) {
  const [sample, select] = useState<Sample>("Mix");
  const [preset, setPreset] = useState(4.8);
  const [compact, pack] = useState(false);
  const [still, reduce] = useState(false);
  const [long, extend] = useState(false);
  const [shortVisible, setShortVisible] = useState(true);
  const [integratedVisible, setIntegratedVisible] = useState(true);
  const [{ momentary, shortTerm, integrated, gain }] = useState(() => ({
    momentary: createSignal<number>(mix[0]),
    shortTerm: createSignal<number>(mix[1]),
    integrated: createSignal<number>(mix[2]),
    gain: createSignal<number>(cut),
  }));
  function show(next: Sample) {
    select(next);
    const [instant, short, average, applied] = next === "Missing" && !bus
      ? [...mix, NaN] as const
      : samples[next];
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
              <LoudnessMeter
                label={long ? "Stream · Main auditorium broadcast" : "Stream"}
                momentary={momentary}
                {...(shortVisible ? { shortTerm } : {})}
                {...(integratedVisible ? { integrated } : {})}
              />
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
            <Choose
              label="Frame"
              values={bus
                ? ["Mix", "Half", "Zero", "Below", "Above", "Missing"]
                : ["Mix", "Neutral", "Boost", "Near zero", "Missing"]}
              value={sample}
              change={show}
            />
            <div className="flex flex-wrap items-center gap-4">
              {bus && (
                <>
                  <Switch checked={shortVisible} onChange={e => setShortVisible(e.target.checked)}>Short-term</Switch>
                  <Switch checked={integratedVisible} onChange={e => setIntegratedVisible(e.target.checked)}>Integrated</Switch>
                </>
              )}
              <Switch checked={long} onChange={e => extend(e.target.checked)}>Long label</Switch>
              <Switch checked={compact} onChange={e => pack(e.target.checked)}>Compact</Switch>
              <Switch checked={still} onChange={e => reduce(e.target.checked)}>Reduced motion</Switch>
            </div>
            <p className={note}>
              {bus
                ? "Half sets the rail to −30 LUFS. Below and Above test its limits of −60 and 0 LUFS. The numbers keep the actual readings."
                : "Mix cuts the vocal by 3.2 dB. Near zero rounds −0.01 dB to 0.0 dB. Missing clears the vocal reading."}
              {" "}Use Tab and Space to change samples. Both motion settings update immediately.
            </p>
          </div>
        </section>
        <section className="grid min-w-0 gap-4">
          <h2 className="text-headline-small">Broadcast check</h2>
          <p className={note}>Local Lab simulation. Replay drops the stream while the vocal moves from a cut to +1.5 dB before the next paint. Radio stays connected.</p>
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
            <Button onClick={() => { show("Mix"); show("Dropout"); }}>Replay dropout</Button>
            <Button variant="tonal" onClick={() => show("Mix")}>Restore stream</Button>
          </div>
        </section>
        {!bus && (
          <section className="grid min-w-0 gap-4">
            <h2 className="text-headline-small">Units</h2>
            <div className="grid w-full max-w-md gap-3">
              <LevelerReadout label="Applied gain" value={preset} />
              <LevelerReadout label="Momentary" value={-15.4} unit="LUFS" />
              <LevelerReadout label="True peak" value={-1.2} unit="dBTP" />
              <p className={note}>A recalled number rolls once. Live signals above always show the latest reading.</p>
              <Button variant="tonal" onClick={() => setPreset(preset > 0 ? -2.5 : 4.8)}>Recall gain</Button>
            </div>
          </section>
        )}
        <Usage lines={[bus ? '<LoudnessMeter label="Stream" momentary={-15.4} shortTerm={-16.2} integrated={-16} />' : '<LevelerReadout label="Lead vocal" value={-3.2} />']} />
      </div>
    </StudyLayout>
  );
}
