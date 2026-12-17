import { IconButton } from "../../src/components/icon-button";

function Dot() {
  return <span aria-hidden="true" className="size-5 rounded-full bg-current" />;
}

export function BasicIconButton() {
  return <IconButton aria-label="Settings" icon={<Dot />} />;
}
