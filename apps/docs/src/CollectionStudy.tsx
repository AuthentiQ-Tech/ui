import { AmbienceIcon, GuitarIcon, MarkerGoodIcon, MarkerLeadIcon, MarkerNoteIcon, MicIcon, RefreshIcon } from "@authentiq-tech/icons";
import { Button, Card, DataTable, List, ListItem, Slider, Switch, type DataTableColumn } from "@authentiq-tech/web";
import { useState, type ReactNode } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Choose, Scene, Usage } from "./StudySamples";

const section = "grid min-w-0 content-start gap-4";
const pair = "grid min-w-0 gap-5 md:grid-cols-2";
const row = "flex flex-wrap items-center gap-x-5 gap-y-2";
const heading = "text-headline-small";
const note = "text-body-large text-on-surface-variant";
const sample = "grid min-w-0 content-start gap-3 rounded-extra-large bg-surface-container-low p-4";
const densities = ["default","compact"] as const;
const tracks = [
  {id:"01", name:"Lead vocal", source:"Studio A", trim:-3, icon:MicIcon},
  {id:"02", name:"Guitar", source:"Direct input", trim:2, icon:GuitarIcon},
  {id:"03", name:"Room", source:"Stereo pair", trim:-6, icon:AmbienceIcon},
];
const db = (n:number) => (n>0?"+":"")+n.toFixed(1)+" dB";
function Header({table=false}) {
  return <header className="grid gap-2">
    <p className="text-label-large text-primary">Containment / {table?"DataTable":"List + ListItem"}</p>
    <h1 className="text-headline-large sm:text-display-large">{table?"DataTable":"List"}</h1>
    <p className={note}>{table?"Compare values across channels and change their order.":"Choose a track by name, with room for a source and a level."}</p>
  </header>;
}

function Signal({track}:{track:typeof tracks[number]}) {
  const Icon = track.icon;
  return <span className="grid size-10 place-items-center rounded-full bg-surface-container-high text-on-surface-variant">
    <Icon animate={false}/>
  </span>;
}

function Motion({table=false, children, replay}:{table?:boolean; children:ReactNode; replay:()=>void}) {
  const [still, setStill] = useState(false);
  return <section className={section} aria-label="Motion">
    <h2 className={heading}>{table?"Reverse the sort":"Move the selection"}</h2>
    <p className={note}>{table?"Watch the direction change in the header. The rows update immediately and the selection follows its channel.":"The check fades between fixed slots. Hold a row to soften its corners, then release to see the ripple settle."}</p>
    <Card className={sample}>
      <div className="mx-auto w-full min-w-0 max-w-lg" data-still={still || undefined}>{children}</div>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button leadingIcon={<RefreshIcon/>} onClick={replay}>{table?"Replay sort":"Replay selection"}</Button>
        <Switch checked={still} onCheckedChange={setStill}>Reduced motion</Switch>
      </div>
    </Card>
  </section>;
}

function Tracks({selected,select,details=true,leading=true,trailing=true,locked=false,long=false}:{
  selected:string; select:(id:string)=>void; details?:boolean; leading?:boolean; trailing?:boolean; locked?:boolean; long?:boolean;
}) {
  return <List aria-label="Tracks">
    {tracks.map(track=><ListItem key={track.id} headline={long && track.id==="01"?"Main auditorium overhead microphone pair":track.name}
      {...(details?{supporting:track.source}:{})} leading={leading ? <Signal track={track}/> : null}
      trailing={trailing ? <bdi dir="ltr">{db(track.trim)}</bdi> : null} disabled={locked && track.id==="03"} selected={track.id===selected}
      onClick={()=>select(track.id)}/>)}
  </List>;
}

export function ListStudy(props:StudyProps) {
  const [selected, select] = useState("02");
  const [lines, setLines] = useState<"one line"|"two lines">("two lines");
  const [density, setDensity] = useState<typeof densities[number]>("default");
  const [leading, setLeading] = useState(true);
  const [trailing, setTrailing] = useState(true);
  const [locked, lock] = useState(false);
  const [long, setLong] = useState(false);
  const [rtl, setRtl] = useState(false);
  const [motion, setMotion] = useState("01");
  return <StudyLayout {...props} slug="list">
    <Header/>
    <section aria-label="Playground" className="grid min-w-0 gap-7 lg:grid-cols-2">
      <Scene>
        <div className="w-full min-w-0" dir={rtl?"rtl":"ltr"} data-density={density}>
          <Tracks selected={selected} select={select} leading={leading} trailing={trailing} long={long} details={lines==="two lines"} locked={locked}/>
        </div>
      </Scene>
      <div className="grid content-center gap-4">
        <h2 className={heading}>Row layout</h2>
        <Choose label="Lines" values={["one line","two lines"] as const} value={lines} change={setLines}/>
        <Choose label="Density" values={densities} value={density} change={setDensity}/>
        <div className={row}>
          <Switch checked={leading} onCheckedChange={setLeading}>Leading icon</Switch>
          <Switch checked={trailing} onCheckedChange={setTrailing}>Trailing value</Switch>
          <Switch checked={long} onCheckedChange={setLong}>Long label</Switch>
          <Switch checked={locked} onCheckedChange={lock}>Disable Room</Switch>
          <Switch checked={rtl} onCheckedChange={setRtl}>Right to left</Switch>
        </div>
        <p className={note}>Tab between available tracks. Press Enter or Space to make one current.</p>
      </div>
    </section>
    <Motion replay={()=>setMotion(motion==="01"?"02":"01")}>
      <Tracks selected={motion} select={setMotion} details={false} leading={false}/>
    </Motion>
    <section className={section} aria-label="Sizes">
      <h2 className={heading}>ListItem sizes</h2>
      <p className={note}>These are minimum heights. Longer labels wrap without pushing the trailing value out of view.</p>
      <div className={pair}>{densities.map(d=><Card key={d} data-density={d} className={sample}>
        <h3 className="text-title-medium">{d==="default"?"Default":"Compact"}</h3>
        <List>
          <ListItem headline="One line" trailing={d==="default"?"56 px":"44 px"} selected={selected==="01"} onClick={()=>select("01")}/>
          <ListItem headline="Two lines" supporting="With supporting text" trailing={d==="default"?"72 px":"60 px"} selected={selected==="02"} onClick={()=>select("02")}/>
        </List>
      </Card>)}</div>
    </section>
    <section className={section} aria-label="States">
      <h2 className={heading}>Interaction states</h2>
      <p className={note}>Still frames show the same row with and without a current selection.</p>
      <div className={pair}>{[false,true].map(current=><Card key={String(current)} className={sample}>
        <h3 className="text-title-medium">{current?"Current":"Available"}</h3>
        <List inert>{["Resting","Hover","Focus","Pressed","Disabled"].map(frame=>
          <ListItem key={frame} data-list-frame={frame} headline={frame} leading={<MicIcon/>}
            selected={current} disabled={frame==="Disabled"} trailing="01"/>)}</List>
      </Card>)}</div>
    </section>
    <Markers/>
    <Usage lines={['<List aria-label="Tracks">','  {tracks.map(track => (','    <ListItem key={track.id} headline={track.name} supporting={track.source}',
      '      selected={selected === track.id} onClick={() => select(track.id)} />','  ))}','</List>']}/>
  </StudyLayout>;
}

const markers = [
  {frame:96000,kind:"Lead",detail:"Channel 01",icon:MarkerLeadIcon},
  {frame:780000,kind:"Note",detail:"Guitar entrance",icon:MarkerNoteIcon},
  {frame:3120000,kind:"Good",detail:"Final chorus",icon:MarkerGoodIcon},
];
function Markers() {
  const [live,setLive] = useState(false);
  const [frame,seek] = useState<number>();
  const [open,setOpen] = useState(true);
  return <section className={section} aria-label="Markers">
    <h2 className={heading}>Herald Mix · Recording markers</h2>
    <p className={note}>Choose a marker to seek and close the list. Live input locks seeking. This local example uses 48,000 frames per second.</p>
    <Card className={sample}>
      <div className={row}>
        <Switch checked={live} onCheckedChange={setLive}>Live input</Switch>
        {!open && <Button variant="tonal" onClick={()=>setOpen(true)}>Show markers</Button>}
        <output className="text-label-large tabular-nums">{frame===undefined?"No seek yet":"Seek · frame "+frame}</output>
      </div>
      {open && <List aria-label="Recording markers">{markers.map(({kind,frame,icon:Icon,detail})=>{
        const seconds=frame/48000;
        return <ListItem key={frame} headline={kind} supporting={detail} leading={<Icon/>}
          trailing={Math.floor(seconds/60)+":"+(seconds%60).toFixed(2).padStart(5,"0")}
          disabled={live} onClick={()=>{seek(frame);setOpen(false);}}/>;
      })}</List>}
    </Card>
  </section>;
}

type Track = typeof tracks[number];
type Order = {column:string; direction:"ascending"|"descending"};
const columns: DataTableColumn<Track>[] = [
  {id:"id", header:"Ch", cell:t=><span className="tabular-nums">{t.id}</span>},
  {id:"name", header:"Track", cell:t=><span className="flex items-center gap-2"><t.icon className="hidden size-5 shrink-0 min-[24rem]:block" animate={false}/>{t.name}</span>},
  {id:"trim", header:"Trim", align:"end", cell:t=><span dir="ltr" className="inline-block whitespace-nowrap">{db(t.trim)}</span>},
];
function ordered(order?:Order) {
  if (!order) return tracks;
  const sign = order.direction==="ascending" ? 1 : -1;
  return [...tracks].sort((a,b)=>sign*(order.column==="trim" ? a.trim-b.trim :
    order.column==="name" ? a.name.localeCompare(b.name) : a.id.localeCompare(b.id)));
}
function nextOrder(column:string, previous?:Order):Order {
  return {column,direction:previous?.column===column && previous.direction==="ascending"?"descending":"ascending"};
}

export function TableStudy(props:StudyProps) {
  const [density, setDensity] = useState<typeof densities[number]>("default");
  const [mode, setMode] = useState<"static"|"sortable"|"locked">("sortable");
  const [order, sort] = useState<Order|undefined>({column:"id",direction:"ascending"});
  const [selected, select] = useState("02");
  const [selectable, allow] = useState(true);
  const [rtl, setRtl] = useState(false);
  const [empty, setEmpty] = useState(false);
  const [motion, setMotion] = useState<Order>({column:"trim",direction:"ascending"});
  const [current, setCurrent] = useState("02");
  const active = mode==="static"?undefined:order;
  return <StudyLayout {...props} slug="data-table">
    <Header table/>
    <section aria-label="Playground" className="table-playground grid min-w-0 gap-7 lg:grid-cols-2">
      <Scene>
        <DataTable label="Track levels" data-density={density} dir={rtl?"rtl":"ltr"}
          columns={columns} rows={empty?[]:ordered(active)} emptyMessage="No tracks to display."
          {...(mode!=="static"?{onSort:(column:string)=>sort(nextOrder(column,order)), sortDisabled:mode==="locked"}:{})}
          {...(active?{sort:active}:{})} {...(selectable?{selectedId:selected,onRowSelect:select}:{})}/>
      </Scene>
      <div className="grid min-w-0 content-center gap-4">
        <h2 className={heading}>Sorting and spacing</h2>
        <Choose label="Headers" values={["static","sortable","locked"] as const} value={mode} change={setMode}/>
        <Choose label="Density" values={densities} value={density} change={setDensity}/>
        <div className={row}>
          <Switch checked={selectable} onCheckedChange={allow}>Row selection</Switch>
          <Switch checked={empty} onCheckedChange={setEmpty}>Empty</Switch>
          <Switch checked={rtl} onCheckedChange={setRtl}>Right to left</Switch>
        </div>
        <div className={row}>
          <Button variant="tonal" disabled={!active || mode==="locked"} onClick={()=>sort(undefined)}>Clear sort</Button>
          <output className="text-label-large">{active?columns.find(c=>c.id===active.column)?.header+" · "+active.direction:"Original order"}</output>
        </div>
        <p className={note}>Tab to a heading or selectable row. Enter and Space activate it. Locked headings keep the current order.</p>
      </div>
    </section>
    <Motion table replay={()=>setMotion(nextOrder("trim",motion))}>
      <DataTable label="Sort preview" columns={columns} rows={ordered(motion)} sort={motion}
        onSort={id=>setMotion(nextOrder(id,motion))} selectedId={current} onRowSelect={setCurrent}/>
    </Motion>
    <section className={section} aria-label="Sizes">
      <h2 className={heading}>Row sizes</h2>
      <p className={note}>The header reserves space for a 40 px sort button. Cells grow to fit controls and wrapping text.</p>
      <div className={pair}>{densities.map(d=><div className={section} key={d}>
        <h3 className="text-title-medium">{d==="default"?"Default · 52 px header, 48 px rows":"Compact · 48 px header, 40 px rows"}</h3>
        <DataTable label={d+" rows"} data-density={d} columns={columns} rows={tracks}/>
      </div>)}</div>
    </section>
    <section className={section} aria-label="States">
      <h2 className={heading}>Interaction states</h2>
      <p className={note}>Compare the Track heading in each still frame. Trim stays static. The selected channel keeps its leading mark when the order changes.</p>
      <div className={pair}>{["Unsorted","Hover","Focus","Pressed","Ascending","Descending","Locked","Empty"].map(frame=>{
        const sorted:Order|undefined = ["Ascending","Descending","Locked"].includes(frame)?
          {column:"name",direction:frame==="Descending"?"descending":"ascending"}:undefined;
        return <div key={frame} className={section}>
          <h3 className="text-title-medium">{frame}</h3>
          <DataTable inert data-table-frame={frame} label={frame} columns={columns.map(c=>({...c,sortable:c.id==="name"}))}
            rows={frame==="Empty"?[]:ordered(sorted).filter(t=>t.id!=="03")} emptyMessage="No tracks to display."
            onSort={()=>{}} sortDisabled={frame==="Locked"} {...(sorted?{sort:sorted,selectedId:"02"}:{})}/>
        </div>;
      })}</div>
    </section>
    <section className={section} aria-label="Row states">
      <h2 className={heading}>Row selection</h2>
      <p className={note}>The first row shows each interaction. Keyboard focus can move independently of the current channel.</p>
      <div className={pair}>{["Resting","Hover","Focus","Pressed","Selected","Selected focus"].map(frame=>
        <div className={section} key={frame}>
          <h3 className="text-title-medium">{frame}</h3>
          <DataTable inert data-row-frame={frame} label={frame+" row"} columns={columns} rows={tracks.slice(0,2)}
            onRowSelect={()=>{}} selectedId={frame.startsWith("Selected")?"01":"02"}/>
        </div>)}</div>
    </section>
    <Channels/>
    <Usage lines={['<DataTable label="Track levels" columns={columns}', '  rows={ordered(order)} sort={order}', '  onSort={id => sort(nextOrder(id, order))}', '  selectedId={selected} onRowSelect={select} />']}/>
  </StudyLayout>;
}

function Channels() {
  const [selected,select] = useState("01");
  const [levels,setLevels] = useState(tracks);
  const [saved,commit] = useState("No trim committed");
  return <section className={section} aria-label="Channels">
    <h2 className={heading}>Herald Mix · Channel trim</h2>
    <p className={note}>Select a channel or adjust its trim. Drag for a local preview, then release to commit in 0.1 dB steps. This example runs without the engine.</p>
    <DataTable label="Channel trim" data-density="compact" selectedId={selected} onRowSelect={select}
      rows={levels} columns={[...columns.slice(0,2),
        {id:"adjust",header:"Adjustment",cell:track=><Slider className="min-w-44" label={"Trim for channel "+Number(track.id)}
          min={-60} max={12} step={0.1} unit="dB" value={track.trim}
          onValueChange={trim=>setLevels(rows=>rows.map(t=>t.id===track.id?{...t,trim}:t))}
          onCommit={trim=>commit("Channel "+track.id+" · "+db(trim))}/>},
        {id:"trim", header:"Preview",align:"end",cell:track=><span dir="ltr" className="inline-block whitespace-nowrap">{db(track.trim)}</span>}]}/>
    <output className="text-label-large tabular-nums">Selected {selected} · {saved}</output>
  </section>;
}
