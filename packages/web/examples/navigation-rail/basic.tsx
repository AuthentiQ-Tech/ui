import { HomeIcon, HomeFilledIcon, DashboardIcon, SettingsIcon } from "@authentiq-tech/icons";
import { useState } from "react";
import { NavigationRail } from "../../src/components/navigation-rail";

export function BasicNavigationRail() {
  const [value, setValue] = useState("board");
  return (
    <NavigationRail
      label="Sections"
      value={value}
      onValueChange={setValue}
      items={[
        { value: "board", label: "Board", icon: <HomeIcon/>, selectedIcon: <HomeFilledIcon/> },
        { value: "library", label: "Library", icon: <DashboardIcon/> },
        { value: "settings", label: "Preferences", icon: <SettingsIcon/>, disabled: true },
      ]}
    />
  );
}
