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
  Clip: [-6, 0, 24],
  Full: [-6, 0, 24],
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
      <div className="flex items-end justify-center gap-3 rounded-large bg-surface-container-low p-4 compact:gap-1">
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
  const [reading, setReading] = useState<"both" | "RMS" | "peak">("both");
  const mode = reading === "RMS" ? "rms" : reading;
  const [stereo, setStereo] = useState(false);
  const [scale, setScale] = useState(true);
  const [hold, setHold] = useState(true);
  const [overlay, setOverlay] = useState(false);
  const [touch, setTouch] = useState(true);
  const [slim, setSlim] = useState(true);
  const [reset, setReset] = useState(0);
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
                vertical
                  ? gr
                    ? "grid w-full max-w-xs grid-cols-3 gap-1"
                    : "grid w-full max-w-60 grid-cols-2 gap-2"
                  : "grid w-full gap-5 compact:gap-3"
              }
            >
              {lanes.map((label, i) => {
                const level = rms - 6 * i;
                const high = peak - 6 * i;
                const gain = Math.min(24, reduction * (i === 1 ? 0.5 : i === 2 ? 1.5 : 1));
                const db = gr ? gain : mode === "peak" ? high : level;
                return (
                  <div
                    key={label}
                    className={vertical ? "grid justify-items-center gap-2" : "grid gap-2 compact:gap-1"}
                  >
                    <div
                      className={vertical ? "grid justify-items-center" : "flex flex-wrap justify-between gap-1"}
                    >
                      <span className="text-label-large">{vertical && i === 0 ? "Lead" : label}</span>
                      <span dir="ltr" className="whitespace-nowrap text-label-medium tabular-nums text-on-surface-variant">
                        {sample === "Missing"
                          ? "No signal"
                          : gr
                            ? (db ? "−" : "") + db.toFixed(1) + " dB"
                            : (db < -60 ? "−∞" : String(db).replace("-", "−")) + " dBFS"}
                      </span>
                    </div>
                    {gr ? (
                      <GainReductionMeter
                        label={label}
                        reduction={db}
                        orientation={orientation}
                        {...(slim ? { className: vertical ? "w-5" : "h-3" } : {})}
                      />
                    ) : (
                      <LevelMeter
                        label={label}
                        level={level}
                        peak={high}
                        {...(stereo ? { levelRight: level - 4, peakRight: high - 3 } : {})}
                        mode={mode}
                        hold={hold}
                        {...(overlay ? { reduction: gain } : {})}
                        resetKey={reset}
                        orientation={orientation}
                        scale={scale}
                        size={vertical && touch ? "touch" : "default"}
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
              values={["Mix", "Loud", gr ? "Full" : "Clip", "Silence", "Missing"] as const}
              value={sample}
              change={setSample}
            />
            <Choose
              label="Orientation"
              values={["horizontal", "vertical"] as const}
              value={orientation}
              change={rotate}
            />
            {gr ? (
              <Switch checked={slim} onChange={(e) => setSlim(e.target.checked)}>Slim track</Switch>
            ) : (
              <>
                <Choose label="Reading" values={["both", "RMS", "peak"] as const} value={reading} change={setReading} />
                <div className={row}>
                  <Switch checked={stereo} onChange={(e) => setStereo(e.target.checked)}>Stereo</Switch>
                  <Switch checked={scale} onChange={(e) => setScale(e.target.checked)}>Scale</Switch>
                  <Switch checked={overlay} onChange={(e) => setOverlay(e.target.checked)}>Reduction</Switch>
                  <Switch checked={hold} onChange={(e) => setHold(e.target.checked)}>Hold</Switch>
                  {vertical && (
                    <Switch checked={touch} onChange={(e) => setTouch(e.target.checked)}>Touch size</Switch>
                  )}
                  <Button variant="text" onClick={() => setReset((key) => key + 1)}>Reset clips</Button>
                </div>
              </>
            )}
            {vertical && (stereo || overlay) && scale && !touch && !gr && (
              <p className={note}>Use Touch size to make room for the vertical scale.</p>
            )}
            <div className={row}>
              <Switch checked={compact} onChange={(e) => pack(e.target.checked)}>
                Compact
              </Switch>
              <Switch checked={still} onChange={(e) => reduce(e.target.checked)}>
                Reduced motion
              </Switch>
            </div>
            <p className={note}>
              {gr
                ? "Full drives the lead compressor to 24 dB of reduction. Silence releases it. The signed labels show gain applied."
                : "Try Clip, then Mix. The peak line holds for 1.5 seconds. Reset clips clears the caps independently. RMS hides the lines."}
              {" "}Missing clears the live reading. Both motion settings follow samples immediately.
            </p>
          </div>
        </section>
        <section className={section}>
          <h2 className="text-headline-small">Default size</h2>
          <div className="flex items-center gap-6">
            {gr ? (
              <GainReductionMeter label="Bus compressor" reduction={6} />
            ) : (
              <LevelMeter label="Main bus" level={-18} peak={-8} />
            )}
            <div className="grid min-w-0 flex-1 gap-2">
              <span className="text-label-large">
                {gr ? "Bus compressor · −6.0 dB" : "Main bus · stereo RMS · 6 dB shared reduction"}
              </span>
              {gr ? (
                <GainReductionMeter label="Horizontal compressor" orientation="horizontal" reduction={6} />
              ) : (
                <LevelMeter label="Stereo main bus" orientation="horizontal" mode="rms" hold={false}
                  level={-24} levelRight={-12} reduction={6} />
              )}
              <p className={note}>
                Vertical tracks are 32 × 192 px. Horizontal tracks are 32 px high.
                {gr ? " Slim tracks are 20 px wide or 12 px high." : " Touch size is 44 × 256 px."}
              </p>
            </div>
          </div>
        </section>
        <Bank />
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
