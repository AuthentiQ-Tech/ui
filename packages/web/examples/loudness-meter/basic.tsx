import { LoudnessMeter } from "../../src/components/loudness-meter";

export function BasicLoudnessMeter() {
  return <LoudnessMeter label="Stream" momentary={-15.4} shortTerm={-16.2} integrated={-16} />;
}
