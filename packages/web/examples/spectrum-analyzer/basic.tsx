import { SpectrumAnalyzer } from "../../src/components/spectrum-analyzer";

const bins = [-48, -42, -36, -28, -22, -16, -12, -18, -24, -30, -38, -46];

export function BasicSpectrumAnalyzer() {
  return <SpectrumAnalyzer label="Vocal spectrum" bins={bins} />;
}
