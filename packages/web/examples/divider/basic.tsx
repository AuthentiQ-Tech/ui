import { Divider } from "../../src/components/divider";

export function BasicDivider() {
  return (
    <div className="flex w-60 flex-col gap-3">
      <p className="text-body-medium">Inputs</p>
      <Divider variant="middle" />
      <p className="text-body-medium">Buses</p>
    </div>
  );
}
