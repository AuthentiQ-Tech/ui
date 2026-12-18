import { useState } from "react";
import { DashboardIcon, DashboardFilledIcon, HomeIcon, HomeFilledIcon, SettingsIcon, SettingsFilledIcon, SearchIcon, CheckIcon } from "@authentiq-tech/icons";
import { Button, IconButton, NavigationRail, Switch, Tabs } from "@authentiq-tech/web";
import { StudyLayout, type StudyProps } from "./StudyLayout";
import { Usage } from "./StudySamples";

const destinations = [
  {value:"home", label:"Home", icon:<HomeIcon/>, selectedIcon:<HomeFilledIcon/>, copy:"Browse the inventory.", path:"/"},
  {value:"foundations", label:"Foundations", icon:<DashboardIcon/>, selectedIcon:<DashboardFilledIcon/>, copy:"Explore soft paper.", path:"/foundations/paper"},
  {value:"components", label:"Components", icon:<SettingsIcon/>, selectedIcon:<SettingsFilledIcon/>, copy:"Start with Button.", path:"/components/button"},
];
const topics = [
  {value:"install", label:"Install", icon:<SettingsIcon/>, copy:"Connect the interface before opening the console."},
  {value:"onboarding", label:"Onboarding", icon:<HomeIcon/>, copy:"Name the inputs and check each source."},
  {value:"daily", label:"Daily", icon:<CheckIcon/>, copy:"Load the saved scene before rehearsal."},
  {value:"failover", label:"Failover", icon:<DashboardIcon/>, copy:"Check the backup source before switching."},
  {value:"troubleshooting", label:"Troubleshooting", icon:<SearchIcon/>, copy:"Check the input assignment on a silent channel."},
];
const row = "flex flex-wrap items-center gap-4";
const note = "text-body-medium text-on-surface-variant";

export function NavigationStudy({rail, ...props}: StudyProps & {rail:boolean}) {
  const name = rail ? "NavigationRail" : "Tabs";
  const [topic, setTopic] = useState("install");
  const [page, setPage] = useState("home");
  const [open, setOpen] = useState(true);
  const [icons, setIcons] = useState(rail);
  const [header, setHeader] = useState(false);
  const [short, setShort] = useState(false);
  const [slow, setSlow] = useState(false);
  const [long, setLong] = useState(false);
  const [locked, setLocked] = useState(false);
  const [rtl, setRtl] = useState(false);
  const [plain, setPlain] = useState(false);
  const [compact, setCompact] = useState(false);
  const [reduced, setReduced] = useState(false);
  const tabs = topics.map((item,i) => ({...item, icon:icons ? item.icon : undefined,
    panelId:"guide-" + item.value, disabled:locked && i === 1,
    label:long && i === 1 ? "Set up your first recording session" : item.label}));
  const sections = destinations.map((item,i) => ({...item, selectedIcon:icons ? item.selectedIcon : undefined,
    disabled:locked && i === 1, label:long && i === 1 ? "Design foundations" : item.label}));
  const destination = sections.find(item => item.value === page) ?? sections[0]!;
  function advance() {
    const enabled = (rail ? sections : tabs).filter(item => !item.disabled);
    const index = enabled.findIndex(item => item.value === (rail ? page : topic));
    const next = enabled[(index + 1) % enabled.length];
    if (next) (rail ? setPage : setTopic)(next.value);
  }
  return <StudyLayout slug={rail ? "navigation-rail" : "tabs"} {...props}>
    <header className="grid gap-2">
      <h1 className="wrap-anywhere text-display-small">{name}</h1>
      <p className="text-body-large">{rail ? "Switch sections in the docs inventory." : "Choose a topic in the Herald Mix guide."}</p>
    </header>
    <section className="grid min-w-0 gap-4">
      <div className={plain ? "" : "paper-scene rounded-extra-large p-3 sm:p-8"}>
        <div data-nav-live="" data-nav-slow={slow || undefined} data-density={compact ? "compact" : "default"} data-still={reduced || undefined}
          dir={rtl ? "rtl" : "ltr"} className={(plain ? "" : "aq-paper rounded-large ") + "mx-auto flex min-h-64 max-w-3xl items-start pb-4"}>
          {rail ? <>
            <NavigationRail label="Inventory" className={short ? "h-48" : ""} items={sections} value={page} onValueChange={setPage}
              header={header && <IconButton aria-label="Search pages in inventory" icon={<SearchIcon/>} onClick={props.search}/>}/>
            <div className="grid min-w-0 gap-4 px-2 py-12 sm:px-8">
              <h2 className="wrap-anywhere text-title-large">{destination.label}</h2>
              <p className={note}><bdi>{destination.copy}</bdi></p>
              <a className="focus-ring text-label-large text-primary underline" href={import.meta.env.BASE_URL + destination.path.slice(1)}>Open page</a>
            </div>
          </> : open ? <div className="grid w-full min-w-0 gap-6 p-3 sm:p-6">
            <Tabs label="Guide" items={tabs} value={topic} onValueChange={setTopic}/>
            {tabs.map(item => <div key={item.value} role="tabpanel" id={item.panelId} aria-label={item.label}
              hidden={item.value !== topic} tabIndex={0} className="focus-ring px-3">
              <h2 className="mb-2 text-title-large">{item.label}</h2><p className={note}><bdi>{item.copy}</bdi></p>
            </div>)}
          </div> : <p className="place-self-center mx-auto text-title-medium">Guide closed</p>}
        </div>
      </div>
      <div className={row}>
        <Button disabled={!open} onClick={advance}>Replay selection</Button>
        {!rail && <Button variant="tonal" onClick={()=>setOpen(!open)}>{open ? "Close guide" : "Reopen guide"}</Button>}
        <Switch checked={icons} onCheckedChange={setIcons}>{rail ? "Filled selection" : "Icons"}</Switch>
        {rail && <Switch checked={header} onCheckedChange={setHeader}>Search header</Switch>}
        {rail && <Switch checked={short} onCheckedChange={setShort}>Short rail</Switch>}
        <Switch checked={locked} onCheckedChange={v=>{
          if (v && page === "foundations") setPage("home");
          if (v && topic === "onboarding") setTopic("install");
          setLocked(v);
        }}>Disable second</Switch>
        <Switch checked={long} onCheckedChange={setLong}>Long label</Switch>
        <Switch checked={compact} onCheckedChange={setCompact}>Compact</Switch>
        <Switch checked={rtl} onCheckedChange={setRtl}>Right to left</Switch>
        <Switch checked={plain} onCheckedChange={setPlain}>Plain surface</Switch>
        <Switch checked={slow} disabled={reduced} onCheckedChange={setSlow}>Quarter speed</Switch>
        <Switch checked={reduced} onCheckedChange={setReduced}>Reduced motion</Switch>
      </div>
      <p className={note}>{rail
        ? "Use Tab and Enter to preview a destination. Open page follows its route. Try Short rail with Search header to check scrolling."
        : "Try the arrows, Home and End. Watch the underline follow each label. Reopen the sample guide to return to your topic."}</p>
    </section>
    <section className="grid gap-4">
      <h2 className="text-headline-small">{rail ? "Collapsed rail · 96 px" : "Primary tabs · 48 px"}</h2>
      <p className={note}>Simulated frames. Hold a live control above to see its ripple.</p>
      <div className={row} inert>
        {["rest","hover","focus","press","selected","disabled"].map(frame=>{
          const value = frame === "selected" ? "home" : "";
          const item = {...destinations[0]!, disabled:frame==="disabled"};
          return <figure key={frame} data-nav-frame={frame} className="grid justify-items-center gap-3">
            {rail ? <NavigationRail label={frame} items={[item]} value={value} onValueChange={()=>{}}/>
              : <Tabs label={frame} items={[item]} value={value} onValueChange={()=>{}}/>}
            <figcaption className="text-label-medium capitalize">{frame}</figcaption>
          </figure>;
        })}
      </div>
    </section>
    <Usage lines={[rail ? '<NavigationRail label="Inventory" items={sections}' : '<Tabs label="Guide" items={tabs}',
      '  value={value} onValueChange={setValue} />']}/>
  </StudyLayout>;
}
