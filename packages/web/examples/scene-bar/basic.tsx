import { useState } from "react";
import { SceneBar } from "../../src/components/scene-bar";

export function BasicSceneBar() {
  const [selected, setSelected] = useState("welcome");
  return (
    <SceneBar
      label="Service"
      selected={selected}
      onSelect={setSelected}
      scenes={[
        { id: "welcome", label: "Welcome" },
        { id: "break", label: "Break", disabled: true },
        { id: "message", label: "Message" },
      ]}
    />
  );
}
