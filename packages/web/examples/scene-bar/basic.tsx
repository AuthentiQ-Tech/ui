import { useState } from "react";
import { SceneBar } from "../../src/components/scene-bar";
import { Button } from "../../src/components/button";

export function BasicSceneBar() {
  const [selected, setSelected] = useState("welcome");
  const [pending, setPending] = useState<string | null>(null);
  return (
    <>
      <SceneBar
        label="Service"
        selected={selected}
        onSelect={setPending}
        scenes={[
          { id: "", label: "Base" },
          { id: "welcome", label: "Welcome" },
          { id: "break", label: "Break", disabled: true },
          { id: "message", label: "Message" },
        ]}
      />
      {/* Simulate the session reply. An empty ID clears the current scene. */}
      <Button disabled={pending === null} onClick={() => {
        if (pending !== null) setSelected(pending);
        setPending(null);
      }}>Confirm scene</Button>
      <Button disabled={pending === null} onClick={() => setPending(null)}>Reject scene</Button>
    </>
  );
}
