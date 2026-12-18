import { NoRecordingsIllustration } from "@authentiq-tech/icons/illustrations";
import { Button } from "../../src/components/button";
import { EmptyState } from "../../src/components/empty-state";

export function BasicEmptyState({ arm }: { arm: () => void }) {
  return <EmptyState media={<NoRecordingsIllustration/>} title="No recordings"
    supporting="Arm a channel to start." action={<Button onClick={arm}>Arm channel</Button>}/>;
}
