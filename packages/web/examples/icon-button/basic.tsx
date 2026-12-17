import { IconButton } from "../../src/components/icon-button";

function Dot() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="6" fill="currentColor" />
    </svg>
  );
}

export function BasicIconButton() {
  return <IconButton aria-label="Settings" icon={<Dot />} />;
}
