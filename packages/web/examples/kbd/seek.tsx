import { Kbd } from "../../src/components/kbd";

export function SeekHint({ held }: { held: boolean }) {
  return (
    <span className="inline-flex items-center gap-1">
      Seek forward 30 seconds
      <Kbd variant="tonal" pressed={held}>Shift</Kbd>
      <Kbd variant="tonal" pressed={held}>→</Kbd>
    </span>
  );
}
