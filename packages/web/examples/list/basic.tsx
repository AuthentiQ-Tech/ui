import { List, ListItem } from "../../src/components/list";

export function BasicList() {
  return (
    <List>
      <ListItem headline="Lead vocal" supporting="Take 2" selected />
    </List>
  );
}
