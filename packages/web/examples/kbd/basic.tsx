import { Kbd } from "../../src/components/kbd";

export function BasicKbd() {
  return (
    <span className="inline-flex items-center gap-1 text-body-medium">
      <Kbd>Shift</Kbd>
      <Kbd>M</Kbd>
    </span>
  );
}
