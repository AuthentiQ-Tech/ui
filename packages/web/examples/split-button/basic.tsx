import { SplitButton } from "../../src/components/split-button";

export function BasicSplitButton() {
  return <SplitButton label="Publish" onClick={() => undefined} onSelect={() => undefined} items={[{ value: "copy", label: "Duplicate" }]} />;
}
