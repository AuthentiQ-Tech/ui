import { useId, useState } from "react";
import { Tabs } from "../../src/components/tabs";

export function BasicTabs() {
  const [value, setValue] = useState("mix");
  const id = useId();
  const items = [
    { value: "mix", label: "Mix", panelId: id + "-mix", text: "Channel levels" },
    { value: "locked", label: "Locked", panelId: id + "-locked", text: "Unavailable", disabled: true },
    { value: "takes", label: "Takes", panelId: id + "-takes", text: "Recorded takes" },
  ];
  return (
    <>
      <Tabs label="Inspector" value={value} onValueChange={setValue} items={items} />
      {items.map(item => (
        <div key={item.value} role="tabpanel" id={item.panelId} aria-label={item.label}
          hidden={value !== item.value} tabIndex={0} className="focus-ring">
          {item.text}
        </div>
      ))}
    </>
  );
}
