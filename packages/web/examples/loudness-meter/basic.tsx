import { LoudnessMeter } from "../../src/components/loudness-meter";

export function BasicLoudnessMeter() {
  return <LoudnessMeter label="Program" momentary={-14} shortTerm={-16} integrated={-18} />;
}
