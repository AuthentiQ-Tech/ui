import { CopyIcon } from "@authentiq-tech/icons";
import { SplitButton } from "../../src/components/split-button";

export function BasicSplitButton() {
  return <SplitButton label="Publish" variant="tonal" size="md"
    onClick={() => undefined} onSelect={() => undefined}
    items={[{value: "copy", label: "Duplicate", icon: <CopyIcon/>}]}/>;
}
