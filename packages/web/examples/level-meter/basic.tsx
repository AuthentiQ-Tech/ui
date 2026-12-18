import { LevelMeter } from "../../src/components/level-meter";

export function BasicLevelMeter() {
  return <LevelMeter label="Vocal" level={-18} peak={-8} orientation="horizontal" scale />;
}
