import { BusSection } from "../../src/components/bus-section";

export function BasicBusSection() {
  return <BusSection label="Outputs" buses={[{ id: "house", name: "House", level: -12, peak: -3 }, { id: "stream", name: "Stream", level: -18, peak: -9 }]} />;
}
