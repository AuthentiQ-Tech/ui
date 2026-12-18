import { GainReductionMeter } from "../../src/components/gain-reduction-meter";

export function BasicGainReductionMeter() {
  return <GainReductionMeter label="Compressor" reduction={6} orientation="horizontal" />;
}
