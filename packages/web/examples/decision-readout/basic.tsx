import { DecisionReadout } from "../../src/components/decision-readout";

export function BasicDecisionReadout() {
  return <DecisionReadout label="Decisions" frame={{ speechActive: true, duckDepth: 0.65, vocalRideDb: -3.2 }} />;
}
