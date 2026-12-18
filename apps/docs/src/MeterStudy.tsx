import { Button, Switch } from "@authentiq-tech/web";
import { createSignal, GainReductionMeter, LevelMeter } from "@authentiq-tech/web/audio";
import { useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Choose, Scene, Usage } from "./StudySamples";

const row = "flex flex-wrap items-center gap-3 compact:gap-2";
const note = "text-body-medium text-on-surface-variant";
const section = "grid min-w-0 gap-4";
const samples = {
  Mix: [-18, -8, 6],
  Loud: [-9, -2, 12],
  Silence: [-160, -160, 0],
  Missing: [NaN, NaN, NaN],
} as const;

function Bank() {
  const [peak] = useState(() => createSignal(-160));
  const [reduction] = useState(() => createSignal(0));
  const [reset, setReset] = useState(0);
  return (
    <section className={section}>
      <h2 className="text-headline-small">Strip check</h2>
      <p className={note}>
        Local Lab simulation. Replay sends a clip and silence before the next paint on 03. The red cap stays until
        reset. The held line lasts 1.5 seconds. Step the compressor independently.
      </p>
      <div className="flex flex-wrap items-end gap-3 rounded-large bg-surface-container-low p-4 compact:gap-1">
        {[-32, -18, peak, -11, -24, -6].map((value, i) => (
          <div key={i} className="grid justify-items-center gap-2 text-label-medium">
            <LevelMeter
              label={"Strip 0" + (i + 1)}
              level={value}
              mode="peak"
              resetKey={i === 2 ? reset : 0}
              className="w-5"
            />
            0{i + 1}
          </div>
        ))}
        <div className="grid justify-items-center gap-2 text-label-medium">
          <GainReductionMeter label="Strip compressor" reduction={reduction} className="w-5" />
          GR
        </div>
      </div>
      <div className={row}>
        <Button
          onClick={() => {
            peak.set(0);
            peak.set(-160);
            reduction.set(6);
          }}
        >
          Replay clip
        </Button>
        <Button variant="tonal" onClick={() => reduction.set(12)}>
          12 dB
        </Button>
        <Button variant="tonal" onClick={() => reduction.set(0)}>
          Release
        </Button>
        <Button variant="text" onClick={() => setReset((n) => n + 1)}>
          Reset 03
        </Button>
      </div>
    </section>
  );
}

export function MeterStudy({ gr, ...props }: StudyProps & { gr: boolean }) {
  const [sample, setSample] = useState<keyof typeof samples>("Mix");
  const [orientation, rotate] = useState<"horizontal" | "vertical">("horizontal");
  const [compact, pack] = useState(false);
  const [still, reduce] = useState(false);
  const [rms, peak, reduction] = samples[sample];
  const vertical = orientation === "vertical";
  const lanes = gr ? ["Lead vocal", "Choir", "Drums"] : ["Lead vocal", "Choir"];
  return (
    <StudyLayout {...props} slug={gr ? "gain-reduction-meter" : "level-meter"}>
      <header className="grid gap-2">
        <p className="text-label-large text-primary">Audio</p>
        <h1 className="wrap-anywhere text-headline-large sm:text-display-large">
          {gr ? "GainReductionMeter" : "LevelMeter"}
        </h1>
        <p className={note}>
          {gr
            ? "Read compression from the right or top edge. The full track represents 24 dB."
            : "Read RMS from the fill and peak from the line. A red cap records a clip."}
        </p>
      </header>
      <div
        className="grid min-w-0 gap-9"
        data-density={compact ? "compact" : "default"}
        data-still={still || undefined}
      >
        <section aria-label="Playground" className="grid min-w-0 gap-7 lg:grid-cols-2">
          <Scene>
            <div
              className={
                vertical ? "flex flex-wrap justify-center gap-2 sm:gap-4" : "grid w-full gap-5 compact:gap-3"
              }
            >
              {lanes.map((label, i) => {
                const db = gr ? reduction * (i === 1 ? 0.5 : i === 2 ? 1.5 : 1) : rms - 6 * i;
                return (
                  <div
                    key={label}
                    className={vertical ? "grid justify-items-center gap-2" : "grid gap-2 compact:gap-1"}
                  >
                    <div
                      className={vertical ? "grid justify-items-center" : "flex flex-wrap justify-between gap-1"}
                    >
                      <span className="text-label-large">{vertical && i === 0 ? "Lead" : label}</span>
                      <span dir="ltr" className="text-label-large tabular-nums">
                        {sample === "Missing"
                          ? "No signal"
                          : gr
                            ? (db ? "−" : "") + db.toFixed(1) + " dB"
                            : (db < -60 ? "−∞" : "−" + Math.abs(db)) + " dBFS"}
                      </span>
                    </div>
                    {gr ? (
                      <GainReductionMeter
                        label={label}
                        reduction={db}
                        orientation={orientation}
                        className={vertical ? "w-5" : "h-3"}
                      />
                    ) : (
                      <LevelMeter
                        label={label}
                        level={db}
                        peak={peak - 6 * i}
                        orientation={orientation}
                        scale
                        size={vertical ? "touch" : "default"}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </Scene>
          <div className="grid content-center gap-4">
            <Choose
              label="Sample"
              values={["Mix", "Loud", "Silence", "Missing"] as const}
              value={sample}
              change={setSample}
            />
            <Choose
              label="Orientation"
              values={["horizontal", "vertical"] as const}
              value={orientation}
              change={rotate}
            />
            <div className={row}>
              <Switch checked={compact} onChange={(e) => pack(e.target.checked)}>
                Compact
              </Switch>
              <Switch checked={still} onChange={(e) => reduce(e.target.checked)}>
                Reduced motion
              </Switch>
            </div>
            <p className={note}>
              Tab to a sample and press Space. Missing input clears the fill. Readings update immediately in both
              motion settings.
            </p>
          </div>
        </section>
        <Bank />
        {!gr && (
          <section className={section}>
            <h2 className="text-headline-small">Stereo RMS with 6 dB reduction</h2>
            <LevelMeter
              label="Main auditorium ambient microphone return"
              orientation="horizontal"
              mode="rms"
              hold={false}
              level={-24}
              levelRight={-12}
              reduction={6}
            />
          </section>
        )}
        <Usage
          lines={[
            gr
              ? '<GainReductionMeter label="Lead vocal" reduction={6} />'
              : '<LevelMeter label="Lead vocal" level={-18} peak={-8} scale />',
          ]}
        />
      </div>
    </StudyLayout>
  );
}
