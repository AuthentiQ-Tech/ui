import { RefreshIcon } from "@authentiq-tech/icons";
import { Button, Card, Combobox, Kbd, Select, Switch, type SelectItem } from "@authentiq-tech/web";
import { useRef, useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Choose, Scene, Usage } from "./StudySamples";

const section = "grid min-w-0 gap-4";
const row = "flex flex-wrap items-center gap-4";
const pair = "grid min-w-0 gap-5 sm:grid-cols-2";
const note = "text-body-medium text-on-surface-variant";
const heading = "text-headline-small";
const variants = ["outlined","filled"] as const;
const sizes = ["default","compact"] as const;
const states = ["enabled","error","read only","disabled"] as const;
const sets = ["standard","long","empty","unavailable"] as const;
const presets = [
  {value:"hall",label:"Concert hall"}, {value:"plate",label:"Vocal plate",disabled:true},
  {value:"room",label:"Studio room"}, {value:"chamber",label:"Chamber"},
  {value:"spring",label:"Spring reverb"},
];
const sources = [
  {value:"mic",label:"Microphone"}, {value:"line",label:"Line input",disabled:true},
  {value:"dante",label:"Dante"}, {value:"usb",label:"USB interface"},
];
const groups = ["Speech","Music","Playback","Ambience"].map(label=>({value:label.toLowerCase(),label}));
const roles: SelectItem[] = [
  {value:"speech_lead",label:"Speech lead"},{value:"speech",label:"Speech"},
  {value:"vocal",label:"Vocal"},{value:"choir",label:"Choir"},{value:"keys",label:"Keys"},
  {value:"guitar",label:"Guitar"},{value:"bass",label:"Bass"},{value:"drums_kick",label:"Kick"},
  {value:"drums_other",label:"Drums"},{value:"drums_overhead",label:"Overheads"},
  {value:"playback",label:"Playback"},{value:"ambience",label:"Ambience"},{value:"ignore",label:"Ignore"},
];
const long = Array.from({length:32},(_,i)=>({value:String(i+1),label:`Channel ${i+1} · ${i%2?"Room microphone":"Main stage overhead microphone"}`}));

function MixLab({searchable}:{searchable:boolean}) {
  const [group,setGroup] = useState("speech");
  const [role,setRole] = useState("speech_lead");
  const Control = searchable?Combobox:Select;
  return <section className={section} aria-label="Mix Lab">
    <h2 className={heading}>Herald Mix · {searchable?"Channel roles":"Monitor groups"}</h2>
    <p className={note}>{searchable?
      "Try a searchable version of the channel role menu. Type “over” to find Overheads and see the role ID sent on selection.":
      "Group monitoring starts on Speech. Choose another group to see the local monitor message."} This preview leaves the engine untouched.</p>
    <Card className={pair}>
      {searchable?<Control label="Role for channel 1" items={roles} value={role} onValueChange={setRole}/>:
        <Control label="Monitor group" items={groups} value={group} onValueChange={setGroup}/>}
      <output className="self-center font-mono text-body-medium wrap-anywhere">{searchable?
        `channels.1.role = "${role}"`:JSON.stringify({target:"group",group})}</output>
    </Card>
  </section>;
}

function Sample({searchable,variant,size,label}:{searchable:boolean;variant:typeof variants[number];size:typeof sizes[number];label:string}) {
  const [value,setValue] = useState(["Empty","Focus","Hover","Error"].includes(label)?"":label==="Long value"?"1":"speech_lead");
  const Control = searchable?Combobox:Select;
  return <div className="min-w-0" data-preview={label.toLowerCase()}>
    <Control label={label} variant={variant} size={size} value={value} onValueChange={setValue}
      items={label==="Long value"?long:roles} readOnly={label==="Read only"} disabled={label==="Disabled"}
      error={label==="Error" && !value} errorText="Choose a role."/>
  </div>;
}

export function PickerStudy({searchable,...props}:StudyProps & {searchable:boolean}) {
  const Control = searchable?Combobox:Select;
  const name = searchable?"Combobox":"Select";
  const [variant,setVariant] = useState<typeof variants[number]>("outlined");
  const [size,setSize] = useState<typeof sizes[number]>("default");
  const [state,setState] = useState<typeof states[number]>("enabled");
  const [set,setList] = useState<typeof sets[number]>("standard");
  const [solid,setSolid] = useState(false);
  const [rtl,setRtl] = useState(false);
  const [value,setValue] = useState(searchable?"hall":"mic");
  const [motion,setMotion] = useState("speech");
  const button = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const base = searchable?presets:sources;
  const items = set==="long"?long:set==="empty"?[]:set==="unavailable"?base.map(item=>({...item,disabled:true})):base;
  const label = set==="long"?"Channel":searchable?"Reverb preset":"Audio source";
  const help = searchable?"Type part of a name to filter.":"Open the list or type the first letters.";
  const motionProps = {label:"Monitor group preview",items:groups,value:motion,onValueChange:setMotion,variant,size,solid};
  return <StudyLayout slug={searchable?"combobox":"select"} {...props}>
    <header className="grid gap-2">
      <p className="text-label-large text-primary">Inputs / Material 3 Expressive</p>
      <h1 className="text-headline-large sm:text-display-large">{name}</h1>
      <p className="text-body-large text-on-surface-variant">{searchable?"Narrow a list by typing, then confirm a match.":"Choose one option from a list and keep the current choice in view."}</p>
    </header>
    <section aria-label="Playground" className="grid gap-7 lg:grid-cols-2">
      <Scene>
        <div dir={rtl?"rtl":"ltr"} className="w-full min-w-0">
          <Control label={label} variant={variant} size={size} items={items} value={value} onValueChange={setValue}
            placeholder={searchable?"Search…":"Choose…"} disabled={state==="disabled"} readOnly={state==="read only"}
            error={state==="error"} errorText="Choose another option." supportingText={help} solid={solid}/>
        </div>
        <output className={note}>Selected · {items.find(item=>item.value===value)?.label??"None"}</output>
      </Scene>
      <div className={section}>
        <h2 className="text-title-medium">Surface and size</h2>
        <Choose label="Surface" values={variants} value={variant} change={setVariant}/>
        <Choose label="Size" values={sizes} value={size} change={setSize}/>
        <h2 className="text-title-medium">Field and options</h2>
        <Choose label="State" values={states} value={state} change={setState}/>
        <Choose label="Options" values={sets} value={set} change={v=>{setList(v);setValue(v==="long"?"1":v==="standard"?base[0]!.value:"");}}/>
        <div className={row}>
          <Switch checked={solid} onCheckedChange={setSolid}>Solid list</Switch>
          <Switch checked={rtl} onCheckedChange={setRtl}>Right to left</Switch>
        </div>
      </div>
    </section>
    <section className={section} aria-label="Motion">
      <h2 className={heading}>Open, move and confirm</h2>
      <p className={note}>The chevron turns as the list opens. The checkmark stays on your saved choice while you move through the available rows.</p>
      <div className={pair}>
        {searchable?<Combobox {...motionProps} ref={input}/>:<Select {...motionProps} ref={button}/>}
        <div className={row}>
          <Button leadingIcon={<RefreshIcon/>} onClick={()=>{if(searchable)input.current?.focus();else button.current?.click();}}>Open list</Button>
          <Switch checked={props.theme.motion==="standard"} onCheckedChange={v=>props.setTheme({...props.theme,motion:v?"standard":"expressive"})}>Standard motion</Switch>
        </div>
      </div>
      <div className={row}><Kbd>↑</Kbd><Kbd>↓</Kbd> Move <Kbd>Enter</Kbd> Confirm <Kbd>Esc</Kbd> Cancel</div>
      <p className={note}>{searchable?"Try “zz” for no matches. Clear the query to see every option.":"With the list closed, arrows change the value immediately. Enter or Space opens the list for preview."}</p>
    </section>
    <MixLab searchable={searchable}/>
    <section className={section}>
      <h2 className={heading}>Sizes and states</h2>
      <p className={note}>Default fields are 56 px tall with 48 px rows. Compact fields are 44 px tall with 40 px rows. Open any editable sample to try it.</p>
      <div className={pair}>{variants.map(v=><div key={v} className="grid min-w-0 content-start gap-5 rounded-extra-large bg-surface-container-low p-5">
        <h3 className="text-title-medium capitalize">{v}</h3>
        {["Default","Compact","Empty","Hover","Focus","Error","Read only","Disabled","Long value"].map(frame=>
          <Sample key={frame} searchable={searchable} label={frame} variant={v} size={frame==="Compact"?"compact":"default"}/>)}
      </div>)}</div>
    </section>
    <Usage lines={[`<${name} label="${label}"`,`  variant="${variant}" size="${size}"`,
      "  items={items} value={value} onValueChange={setValue}",`  supportingText="${help}"`,solid && "  solid",
      state==="error" && '  error errorText="Choose another option."',state==="disabled" && "  disabled",state==="read only" && "  readOnly","/>"]}/>
  </StudyLayout>;
}
