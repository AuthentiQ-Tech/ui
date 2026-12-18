import { AddIcon } from "@authentiq-tech/icons";
import { Fab } from "../../src/components/fab";

export function ContainerFab({ onAdd }: { onAdd: () => void }) {
  return <Fab aria-label="Add track" variant="primary-container" size="lg" icon={<AddIcon />} onClick={onAdd} />;
}
