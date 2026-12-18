import { Progress } from "../../src/components/progress";

export function BasicProgress({ fraction = 0.4 }: { fraction?: number }) {
  return <Progress label="Analysis" value={fraction * 100} wavy />;
}
