import { SpectrumAnalyzer } from "../../src/components/spectrum-analyzer";

const bins = Array.from({ length: 2049 }, (_, index) => index === 2048 ? 0 : -42);

export function BasicSpectrumAnalyzer() {
  return <SpectrumAnalyzer label="Vocal spectrum" bins={bins} />;
}
