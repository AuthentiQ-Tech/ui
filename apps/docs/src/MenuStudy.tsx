import { CodeSample } from "./StudySamples";
import {
  ArchiveIcon, CopyIcon, DownloadIcon, MarkerAnnouncementsIcon, MarkerBadIcon, MarkerGoodIcon,
  MarkerLeadIcon, MarkerOtherIcon, MarkerPrayerIcon, MarkerSermonIcon, MarkerWorshipIcon,
  MoreIcon, SaveIcon,
} from "@authentiq-tech/icons";
import { ScrollView, Button, Menu, SplitButton, Switch } from "@authentiq-tech/web";
import { useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";

const sizes = [["xs", 32], ["sm", 40], ["md", 56], ["lg", 96], ["xl", 136]] as const;
const tones = ["filled", "tonal", "elevated", "outlined"] as const;
const triggers = ["Label", "Icon"] as const;
type Tone = typeof tones[number];
type Size = typeof sizes[number][0];
const commands = [
  ["copy", "Save a copy", CopyIcon],
  ["archive", "Archive", ArchiveIcon],
  ["download", "Download", DownloadIcon],
] as const;
const markers = [
  ["Lead", MarkerLeadIcon], ["Bad", MarkerBadIcon], ["Good", MarkerGoodIcon],
  ["Worship", MarkerWorshipIcon], ["Sermon", MarkerSermonIcon], ["Prayer", MarkerPrayerIcon],
  ["Announcements", MarkerAnnouncementsIcon], ["Other", MarkerOtherIcon],
] as const;

function MarkerExample() {
  const [live, setLive] = useState(true);
  const [recording, setRecording] = useState(true);
  const [channel, setChannel] = useState(false);
  const [kind, setKind] = useState("");
  const canMark = !live || recording;
  return <section className="grid gap-4">
    <h2 className="text-headline-small">Herald Mix · Marker commands</h2>
    <p className="text-body-medium text-on-surface-variant">Live input requires recording. Lead also needs a selected channel. This local example closes after one command. Mix Lab keeps its marker dialog open for repeated entries, notes and seeking.</p>
    <div className="flex flex-wrap items-center gap-5">
      <Switch checked={live} onChange={e => setLive(e.target.checked)}>Live input</Switch>
      <Switch checked={recording} onChange={e => setRecording(e.target.checked)}>Recording</Switch>
      <Switch checked={channel} onChange={e => setChannel(e.target.checked)}>Channel selected</Switch>
    </div>
    <div className="flex flex-wrap items-center gap-5">
      <Menu label="Add marker" onSelect={setKind} items={markers.map(([label, Glyph]) => ({
        label, value: label.toLowerCase(), icon: <Glyph animate={false}/>,
        disabled: !canMark || (label === "Lead" && !channel),
      }))}/>
      <output className="text-label-large text-primary">{kind ? `addMarker("${kind}")` : "Choose a category"}</output>
    </div>
  </section>;
}

const note = "text-body-medium text-on-surface-variant";

export function MenuStudy({split, ...props}: StudyProps & {split: boolean}) {
  const [tone, setTone] = useState<Tone>("filled");
  const [custom, setCustom] = useState(false);
  const [size, setSize] = useState<Size>("sm");
  const [icons, setIcons] = useState(true);
  const [end, setEnd] = useState(false);
  const [empty, setEmpty] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [primaryDisabled, setPrimaryDisabled] = useState(false);
  const [result, setResult] = useState("");
  const name = split ? "SplitButton" : "Menu";
  const align = end ? "end" : "start";
  const items = commands.map(([value, label, Glyph]) => ({
    label, value, disabled: value === "archive", icon: icons ? <Glyph animate={false}/> : undefined,
  }));
  function sample(options: {variant?: Tone; icon?: boolean; height?: Size; frame?: string; live?: boolean} = {}) {
    const {variant = tone, icon = custom, height = "sm", frame, live} = options;
    const shared = {
      items: (live ? empty : frame === "Menu disabled") ? [] : items,
      size: height, disabled: live ? disabled : frame === "Disabled",
      onSelect: (value: string) => setResult(`onSelect("${value}")`),
    };
    return split ?
      <SplitButton {...shared} label="Save" variant={variant} onClick={() => setResult("onClick() · Save")}
        primaryDisabled={live ? primaryDisabled : frame === "Primary disabled"} leadingIcon={icons && <SaveIcon animate={false}/>}/> :
      <Menu {...shared} label="Actions" align={align} trigger={icon ? <MoreIcon animate={false}/> : undefined}/>;
  }
  const frames = ["Enabled", "Hover", "Focus", "Pressed", "Open", "Disabled",
    ...(split ? ["Primary disabled", "Menu disabled"] : [])];
  const code = [
    `<${name}`, `  label="${split ? "Save" : "Actions"}"`, `  size="${size}"`,
    ...(split ? [`  variant="${tone}"`, icons && "  leadingIcon={<SaveIcon />}", "  onClick={save}", primaryDisabled && "  primaryDisabled"] :
      [`  align="${align}"`, custom && "  trigger={<MoreIcon />}"]),
    disabled && "  disabled", "  onSelect={runCommand}",
    empty ? "  items={[]}" : "  items={[",
    ...(!empty ? commands.map(([value,label]) =>
      `    { value: "${value}", label: "${label}"${icons ? `, icon: <${value[0]?.toUpperCase()}${value.slice(1)}Icon />` : ""}${value === "archive" ? ", disabled: true" : ""} },`) : []),
    !empty && "  ]}", "/>",
  ].filter(Boolean).join("\n");
  return <StudyLayout slug={split ? "split-button" : "menu"} {...props}>
    <header className="grid gap-2">
      <p className="text-label-large text-primary">{split ? "Actions" : "Overlays"} / Material 3 Expressive</p>
      <h1 className="break-words text-headline-large sm:text-display-large">{name}</h1>
      <p className="text-body-large text-on-surface-variant">{split ?
        "Save in one press, or open the chevron for related commands." :
        "Open a short list of commands on a floating sheet of paper."}</p>
    </header>
    <section aria-label="Playground" className="grid gap-7 lg:grid-cols-2">
      <div className="paper-scene grid min-w-0 place-items-center rounded-extra-large-increased p-3 sm:p-7">
        <div className="aq-paper grid min-h-64 w-full min-w-0 content-center gap-3 rounded-extra-large py-8" data-raised="">
          <ScrollView axis="horizontal" aria-label="Action group preview" contentClassName="group-scroll">{sample({live:true, height:size})}</ScrollView>
          <output className="text-center text-label-large text-primary">{result || "Try an action"}</output>
        </div>
      </div>
      <div className="grid content-center gap-5">
        <div className="flex flex-wrap gap-2">{split ? tones.map(v =>
          <Button key={v} variant="tonal" selected={tone === v} onClick={() => setTone(v)}>{v}</Button>) :
          triggers.map(v => <Button key={v} variant="tonal" selected={custom === (v === "Icon")} onClick={() => setCustom(v === "Icon")}>{v} trigger</Button>)}</div>
        <div className="flex flex-wrap gap-2">{sizes.map(([v]) =>
          <Button key={v} variant="tonal" selected={size === v} onClick={() => setSize(v)}>{v.toUpperCase()}</Button>)}</div>
        <div className="flex flex-wrap items-center gap-5">
          <Switch checked={icons} onChange={e => setIcons(e.target.checked)}>Leading icons</Switch>
          {split ? <Switch checked={primaryDisabled} onChange={e => setPrimaryDisabled(e.target.checked)}>Disable primary</Switch> :
            <Switch checked={end} onChange={e => setEnd(e.target.checked)}>Align end</Switch>}
          <Switch checked={empty} onChange={e => setEmpty(e.target.checked)}>Empty menu</Switch>
          <Switch checked={disabled} onChange={e => setDisabled(e.target.checked)}>Disabled</Switch>
        </div>
        <p className={note}>Press ↓ to open. Use arrows or type a command name, then press Enter. Escape returns focus to the trigger. Archive stays disabled.</p>
      </div>
    </section>
    <section aria-label="Variants" className="grid gap-4">
      <h2 className="text-headline-small">{split ? "Emphasis" : "Trigger variants"}</h2>
      <div className={split ? "grid gap-3 sm:grid-cols-2 lg:grid-cols-4" : "grid gap-3 sm:grid-cols-2"}>
        {(split ? tones : triggers).map(v => <figure key={v} className="min-w-0 rounded-large bg-surface-container-low py-4">
          <ScrollView axis="horizontal" aria-label="Action group preview" contentClassName="group-scroll">{v === "Icon" || v === "Label" ? sample({icon:v === "Icon"}) : sample({variant:v})}</ScrollView>
          <figcaption className="text-center text-label-medium capitalize">{v}</figcaption>
        </figure>)}
      </div>
    </section>
    <section aria-label="Sizes" className="grid gap-3">
      <h2 className="text-headline-small">Trigger sizes</h2>
      <p className={note}>Menu rows stay at least 48 px tall at every size. Scroll wide examples sideways.</p>
      {sizes.map(([height,px]) => <figure key={height} className="grid min-w-0 items-center rounded-large bg-surface-container-low p-3 sm:grid-cols-5">
        <figcaption className="px-3 text-label-large">{height.toUpperCase()} · {px} px</figcaption>
        <ScrollView axis="horizontal" aria-label="Action group preview" contentClassName="group-scroll" className="sm:col-span-4">{sample({height})}</ScrollView>
      </figure>)}
    </section>
    <section aria-label="States" className="grid gap-4">
      <h2 className="text-headline-small">Interaction states</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{frames.map(frame =>
        <figure key={frame} className="min-w-0 rounded-large bg-surface-container-low py-4">
          <ScrollView axis="horizontal" aria-label="Action group preview" contentClassName="group-scroll" inert data-menu-frame={frame}>{sample({frame})}</ScrollView>
          <figcaption className="text-center text-label-medium">{frame}</figcaption>
        </figure>)}</div>
      <div className="flex flex-wrap items-center gap-6 rounded-extra-large bg-surface-container-low p-6">
        <div inert className="aq-paper w-60 max-w-full rounded-large p-2" data-raised="">
          {items.map(({label,icon,disabled},i) => <button key={label} disabled={disabled} data-highlighted={i === 0 ? "" : undefined}
            className="aq-menu-item state-layer flex min-h-12 w-full items-center gap-3 rounded-medium px-3 text-body-large disabled:text-on-surface/38 [&_svg]:size-5">{icon}{label}</button>)}
        </div>
        <p className={note}>Highlighted, disabled and resting rows. Highlight follows focus and clears on close.</p>
      </div>
    </section>
    <section aria-label="Motion" className="grid gap-4">
      <h2 className="text-headline-small">Motion</h2>
      <p className={note}>Open and dismiss the menu to replay its fade and expansion from the anchor. {split && "The inner corners round as the chevron turns. "}Hold a press for the quarter-speed ripple. Reduced motion skips the transitions.</p>
      <div className="flex flex-wrap items-center gap-6">
        {sample({icon:false})}
        <Switch checked={props.theme.motion === "standard"} onChange={e => props.setTheme({...props.theme, motion:e.target.checked ? "standard" : "expressive"})}>Standard motion</Switch>
      </div>
    </section>
    {!split && <MarkerExample/>}
    <section>
      <h2 className="text-headline-small">Usage</h2>
      <CodeSample className="mt-4">{code}</CodeSample>
    </section>
  </StudyLayout>;
}
