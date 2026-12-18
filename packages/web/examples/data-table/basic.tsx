import { useState } from "react";
import { DataTable } from "../../src/components/data-table";

const buses = [{id:"main",name:"Main",channels:8},{id:"monitor",name:"Monitor",channels:4}];
export function BasicDataTable() {
  const [ascending, setAscending] = useState(true);
  return (
    <DataTable
      label="Buses"
      rows={ascending ? buses : [...buses].reverse()}
      sort={{column:"name",direction:ascending ? "ascending" : "descending"}}
      onSort={() => setAscending(!ascending)}
      columns={[
        {id:"name",header:"Bus",cell:row=>row.name},
        {id:"count",header:"Channels",align:"end",sortable:false,cell:row=>row.channels},
      ]}
    />
  );
}
