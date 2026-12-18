import { useState } from "react";
import { List, ListItem } from "../../src/components/list";

export function BasicList() {
  const [current, select] = useState("lead");
  return (
    <List aria-label="Takes">
      <ListItem headline="Lead vocal" supporting="Take 2" trailing="01" selected={current === "lead"} onClick={() => select("lead")}/>
      <ListItem headline="Room pair" supporting="Take 1" trailing="02" selected={current === "room"} onClick={() => select("room")}/>
    </List>
  );
}
