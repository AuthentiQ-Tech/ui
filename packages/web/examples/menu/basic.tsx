import { Menu } from "../../src/components/menu";

export function BasicMenu() {
  return <Menu label="Marker menu" onSelect={() => undefined} items={[{ value: "sermon", label: "Sermon" }]} />;
}
