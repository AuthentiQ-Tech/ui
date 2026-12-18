import { SettingsIcon } from "@authentiq-tech/icons";
import { IconButton } from "../../src/components/icon-button";

export function BasicIconButton() {
  return <IconButton aria-label="Settings" variant="tonal" icon={<SettingsIcon />} />;
}
