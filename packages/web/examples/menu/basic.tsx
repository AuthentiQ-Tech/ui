import { MoreIcon } from "@authentiq-tech/icons";
import { Menu } from "../../src/components/menu";

export function BasicMenu() {
  return <Menu label="Marker menu" trigger={<MoreIcon/>} align="end" onSelect={() => undefined}
    items={[{value: "sermon", label: "Sermon"}, {value: "lead", label: "Lead", disabled: true}]}/>;
}
