import { GainReductionMeter } from "../../src/components/gain-reduction-meter";

export function BasicGainReductionMeter() {
  const reduction = 6;
  return (
    <div className="grid gap-2">
      <div className="flex justify-between text-label-medium">
        <span>Compressor</span>
        <span dir="ltr" className="tabular-nums">−{reduction.toFixed(1)} dB</span>
      </div>
      <GainReductionMeter label="Compressor" reduction={reduction} orientation="horizontal" />
    </div>
  );
}
