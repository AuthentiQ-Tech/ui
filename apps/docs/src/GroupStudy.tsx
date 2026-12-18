import { CodeSample } from "./StudySamples";
import { BusIcon, InputIcon, MicIcon, MusicIcon, OutputIcon, PauseIcon, PlayIcon, RefreshIcon, SpeakerIcon } from "@authentiq-tech/icons";
import { ScrollView, Button, ButtonGroup, IconButton, SegmentedButton, Select, Switch, type ButtonProps } from "@authentiq-tech/web";
import { useState } from "react";
import { StudyLayout, type StudyProps } from "./StudyLayout";

const sizes = [["xs", 32], ["sm", 40], ["md", 56], ["lg", 96], ["xl", 136]] as const;
const tones = ["filled", "tonal", "elevated", "outlined", "text"] as const;
const tracks = [["Voice", MicIcon], ["Music", MusicIcon], ["Room", SpeakerIcon]] as const;
const scopes = [["Input", InputIcon], ["Bus", BusIcon], ["Output", OutputIcon]] as const;
const frames = ["Enabled", "Hover", "Focus", "Pressed", "Selected", "Disabled", "Selected disabled", "All disabled"];
type Size = typeof sizes[number][0];
type Tone = typeof tones[number];
type Layout = "connected" | "standard";
type Content = "Labels" | "Leading icons" | "Icons only";

function TrackGroup({layout, size, tone, content, selected, change, disabled, skip, label}: {
  layout: Layout; size: Size; tone: Tone; content: Content; selected: string[];
  change: (values: string[]) => void; disabled: boolean; skip: boolean; label: string;
}) {
  return (
    <ButtonGroup variant={layout} aria-label={label}>
      {tracks.map(([name, Glyph], i) => {
        const on = selected.includes(name);
        const props = { size, disabled: disabled || (skip && i === 1), selected: on,
          onClick: () => change(on ? selected.filter(v => v !== name) : [...selected, name]) };
        return content === "Icons only" ?
          <IconButton key={name} {...props} aria-label={name} icon={<Glyph animate={false}/>}
            variant={tone === "text" || tone === "elevated" ? "standard" : tone}/> :
          <Button key={name} {...props} variant={tone} leadingIcon={content === "Leading icons" ? <Glyph animate={false}/> : null}>{name}</Button>;
      })}
    </ButtonGroup>
  );
}

function Scope({multiple, icons, selected, change, disabled, skip, label}: {
  multiple: boolean; icons: boolean; selected: string[]; change: (values: string[]) => void;
  disabled: boolean; skip: boolean; label: string;
}) {
  const items = scopes.map(([name, Glyph], i) => ({value: name, label: name,
    disabled: skip && i === 1, icon: icons ? <Glyph animate={false}/> : null}));
  return multiple ?
    <SegmentedButton aria-label={label} selection="multiple" items={items} disabled={disabled} value={selected} onValueChange={change}/> :
    <SegmentedButton aria-label={label} selection="single" items={items} disabled={disabled} value={selected[0] ?? ""} onValueChange={v => change([v])}/>;
}

const taps = ["Stream", "Radio", "Raw", "FOH", "Group", "Channel"].map(label => ({label, value: label.toLowerCase()}));
const groups = ["Speech", "Music", "Playback", "Ambience"].map(label => ({label, value: label.toLowerCase()}));
const channels = [{value: "1", label: "01 Voice"}, {value: "2", label: "02 Music"}];

function MonitorExample() {
  const [tap, setTap] = useState("stream");
  const [group, setGroup] = useState("speech");
  const [channel, setChannel] = useState(channels[0]?.value ?? "1");
  return (
    <section className="grid gap-4">
      <h2 className="text-headline-small">Herald Mix · Monitor taps</h2>
      <p className="text-body-medium text-on-surface-variant">Choose Group or Channel to reveal the next choice. This local example uses two sample channels.</p>
      <ScrollView axis="horizontal" aria-label="Action group preview" contentClassName="group-scroll">
        <SegmentedButton aria-label="Monitor tap" selection="single" value={tap} onValueChange={setTap} items={taps}/>
      </ScrollView>
      {tap === "group" && <Select className="w-48" label="Monitor group" items={groups} value={group} onValueChange={setGroup}/>}
      {tap === "channel" && <Select className="w-48" label="Monitor channel" items={channels} value={channel} onValueChange={setChannel}/>}
      <output className="font-mono text-body-medium text-primary">
        {tap === "group" ? `onTarget("group", "${group}")` : tap === "channel" ? `onTarget("channel", undefined, ${channel})` : `onTarget("${tap}")`}
      </output>
    </section>
  );
}

function TransportExample() {
  const [playing, setPlaying] = useState(false);
  const [connected, setConnected] = useState(true);
  return (
    <section className="grid gap-4">
      <h2 className="text-headline-small">Herald Mix · Transport actions</h2>
      <p className="text-body-medium text-on-surface-variant">Play and Pause run separate commands. Disconnect to disable both. This example changes local state without playing audio.</p>
      <div className="flex flex-wrap items-center gap-5">
        <ButtonGroup aria-label="Transport" variant="standard">
          <Button variant={playing ? "tonal" : "filled"} disabled={!connected} leadingIcon={<PlayIcon/>} onClick={() => setPlaying(true)}>Play</Button>
          <Button variant="outlined" disabled={!connected} leadingIcon={<PauseIcon/>} onClick={() => setPlaying(false)}>Pause</Button>
        </ButtonGroup>
        <output className="text-label-large text-primary">{!connected ? "Disconnected" : playing ? "Playing" : "Paused"}</output>
        <Switch checked={connected} onChange={e => setConnected(e.target.checked)}>Connected</Switch>
      </div>
    </section>
  );
}

export function GroupStudy({segmented, ...props}: StudyProps & {segmented: boolean}) {
  const [layout, setLayout] = useState<Layout>("connected");
  const [tone, setTone] = useState<Tone>("tonal");
  const [content, setContent] = useState<Content>("Leading icons");
  const [size, setSize] = useState<Size>("sm");
  const [multiple, setMultiple] = useState(false);
  const [single, setSingle] = useState(["Input"]);
  const [many, setMany] = useState(["Input", "Output"]);
  const [active, setActive] = useState(["Music"]);
  const [disabled, setDisabled] = useState(false);
  const [skip, setSkip] = useState(false);
  const [icons, setIcons] = useState(true);
  const { theme, setTheme } = props;
  const group = { layout, tone, size, content, selected: active, change: setActive, disabled, skip };
  const scope = { multiple, icons, selected: multiple ? many : single, change: multiple ? setMany : setSingle, disabled, skip };
  const iconOnly = content === "Icons only";
  const name = segmented ? "SegmentedButton" : "ButtonGroup";
  const visible = segmented ? scope.selected : active;
  function cycle() {
    if (segmented) {
      if (multiple) setMany(many.includes("Output") ? many.filter(v => v !== "Output") : [...many, "Output"]);
      else setSingle([single[0] === "Output" ? "Input" : "Output"]);
    } else setActive(active.includes("Room") ? active.filter(v => v !== "Room") : [...active, "Room"]);
  }
  const code = segmented ? [
    'import { SegmentedButton } from "@authentiq-tech/web";',
    ...(icons ? ['import { InputIcon, BusIcon, OutputIcon } from "@authentiq-tech/icons";'] : []),
    'import { useState } from "react";', '',
    'export function Scope() {',
    `  const [value, setValue] = useState${multiple ? "<string[]>" : ""}(${JSON.stringify(multiple ? many : single[0])});`,
    '  return (', `    <SegmentedButton aria-label="Scope" selection="${multiple ? "multiple" : "single"}"${disabled ? " disabled" : ""}`,
    '      value={value} onValueChange={setValue} items={[',
    ...scopes.map(([label], i) => `        { value: "${label}", label: "${label}"${icons ? `, icon: <${label}Icon />` : ""}${skip && i === 1 ? ", disabled: true" : ""} },`),
    '      ]} />', '  );', '}',
  ] : [
    `import { ButtonGroup, ${iconOnly ? "IconButton" : "Button"} } from "@authentiq-tech/web";`,
    ...(content !== "Labels" ? ['import { MicIcon, MusicIcon, SpeakerIcon } from "@authentiq-tech/icons";'] : []),
    'import { useState } from "react";', '',
    'export function Tracks() {',
    `  const [active, setActive] = useState<string[]>(${JSON.stringify(active)});`,
    '  const toggle = (key: string) => setActive(values => values.includes(key)',
    '    ? values.filter(v => v !== key) : [...values, key]);',
    '  return (', `    <ButtonGroup aria-label="Tracks" variant="${layout}">`,
    ...tracks.flatMap(([label], i) => {
      const glyph = ["MicIcon", "MusicIcon", "SpeakerIcon"][i];
      return [
        `      <${iconOnly ? "IconButton" : "Button"} variant="${iconOnly && tone === "text" ? "standard" : tone}" size="${size}"${disabled || (skip && i === 1) ? " disabled" : ""}`,
        `        selected={active.includes("${label}")} onClick={() => toggle("${label}")}`,
        iconOnly ? `        aria-label="${label}" icon={<${glyph} />} />` :
          `        ${content === "Leading icons" ? `leadingIcon={<${glyph} />}` : ""}>${label}</Button>`,
      ];
    }), '    </ButtonGroup>', '  );', '}',
  ];
  return (
    <StudyLayout {...props} slug={segmented ? "segmented-button" : "button-group"}>
      <header className="pt-3">
        <p className="text-label-large text-primary">Actions / Material 3 Expressive</p>
        <h1 className="mt-2 break-words text-headline-large sm:text-display-large">{name}</h1>
        <p className="mt-2 text-body-large text-on-surface-variant">{segmented ?
          "Choose one value or combine several. The selection stays visible as keyboard focus moves." :
          "Keep related actions together. Each button retains its own focus, press and selected state."}</p>
      </header>
      <section aria-label="Playground" className="grid gap-7 lg:grid-cols-2">
        <div className="paper-scene grid min-w-0 place-items-center rounded-extra-large-increased p-3 sm:p-7">
          <div className="aq-paper grid min-h-64 w-full min-w-0 content-center gap-3 rounded-extra-large py-8" data-raised="">
            <ScrollView axis="horizontal" aria-label="Action group preview" contentClassName="group-scroll">
              {segmented ? <Scope {...scope} label="Scope"/> : <TrackGroup {...group} label="Tracks"/>}
            </ScrollView>
            <output className="text-center text-label-large text-on-surface-variant">{visible.join(" · ") || "None selected"}</output>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-5">
          <fieldset><legend className="mb-3 text-title-medium">{segmented ? "Selection" : "Layout"}</legend>
            <div className="flex flex-wrap gap-2">
              {segmented ? (["Single", "Multiple"] as const).map(v =>
                <Button key={v} variant="tonal" selected={multiple === (v === "Multiple")} onClick={() => setMultiple(v === "Multiple")}>{v}</Button>) :
                (["connected", "standard"] as const).map(v =>
                  <Button key={v} variant="tonal" className="capitalize" selected={layout === v} onClick={() => setLayout(v)}>{v}</Button>)}
            </div>
          </fieldset>
          {!segmented && <>
            <fieldset><legend className="mb-3 text-title-medium">Child size</legend>
              <div className="flex flex-wrap gap-2">{sizes.map(([v]) =>
                <Button key={v} variant="tonal" selected={size === v} onClick={() => setSize(v)}>{v.toUpperCase()}</Button>)}</div>
            </fieldset>
            <fieldset><legend className="mb-3 text-title-medium">Content</legend>
              <div className="flex flex-wrap gap-2">{(["Labels", "Leading icons", "Icons only"] as const).map(v =>
                <Button key={v} variant="tonal" selected={content === v} onClick={() => {
                  setContent(v);
                  if (v === "Icons only" && tone === "elevated") setTone("tonal");
                }}>{v}</Button>)}</div>
            </fieldset>
            <div aria-label="Emphasis" role="group" className="flex flex-wrap gap-2">
              {tones.filter(t => !iconOnly || t !== "elevated").map(t =>
                <Button key={t} variant="tonal" className="capitalize" selected={tone === t} onClick={() => setTone(t)}>{iconOnly && t === "text" ? "standard" : t}</Button>)}
            </div>
          </>}
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            {segmented && <Switch checked={icons} onChange={e => setIcons(e.target.checked)}>Icons</Switch>}
            <Switch checked={skip} onChange={e => setSkip(e.target.checked)}>Disable middle</Switch>
            <Switch checked={disabled} onChange={e => setDisabled(e.target.checked)}>Disable all</Switch>
          </div>
          <p className="text-body-medium text-on-surface-variant">{segmented ?
            (multiple ? "Arrows move focus. Space or Enter toggles the focused item independently." : "Use the arrow keys, Home or End. Selecting the same item keeps it active.") :
            "Use Tab to reach each action, or Option+Tab in Safari. Hold to tighten the corners. Scroll wide groups sideways."}</p>
        </div>
      </section>
      <section className="grid min-w-0 gap-4" aria-label="Variants">
        <h2 className="text-headline-small">{segmented ? "Selection modes · 40 px" : "Group layouts"}</h2>
        <div className="grid min-w-0 gap-4 lg:grid-cols-2">
          {[false,true].map(second => <figure key={String(second)} className="min-w-0 rounded-extra-large bg-surface-container-low py-5">
            <ScrollView axis="horizontal" aria-label="Action group preview" contentClassName="group-scroll">{segmented ?
              <Scope {...scope} multiple={second} disabled={false} skip={false} selected={second ? many : single}
                change={second ? setMany : setSingle} label={second ? "Multiple choices" : "Single choice"}/> :
              <TrackGroup {...group} layout={second ? "standard" : "connected"} size="sm" disabled={false} skip={false}
                label={second ? "Standard actions" : "Connected actions"}/>}</ScrollView>
            <figcaption className="text-center text-label-medium text-on-surface-variant">{segmented ? second ? "Multiple" : "Single" :
              second ? "Standard · 12 px gap" : "Connected · 2 px gap"}</figcaption>
          </figure>)}
        </div>
      </section>
      {!segmented && <section aria-label="Sizes" className="grid gap-3">
        <h2 className="text-headline-small">Child sizes</h2>
        <p className="text-body-medium text-on-surface-variant">The group follows its children. Compare all five sizes with the current layout and content.</p>
        {sizes.map(([v, px]) => <figure key={v} className="grid min-w-0 items-center rounded-large bg-surface-container-low p-3 sm:grid-cols-5">
          <figcaption className="px-3 text-label-large">{v.toUpperCase()} · {px} px</figcaption>
          <ScrollView axis="horizontal" aria-label="Action group preview" contentClassName="group-scroll" className="sm:col-span-4"><TrackGroup {...group} size={v} disabled={false} skip={false} label={v + " actions"}/></ScrollView>
        </figure>)}
      </section>}
      <section aria-label="States">
        <h2 className="text-headline-small">Interaction states</h2>
        <p className="mt-2 text-body-medium text-on-surface-variant">Compare the middle item at 40 px. Try the same states in the playground.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {frames.map(frame => {
            const chosen = frame.startsWith("Selected");
            const shared = {disabled: frame === "All disabled", skip: frame.endsWith("disabled") || frame === "Disabled",
              label: frame, change: () => undefined};
            return <figure key={frame} className="min-w-0 rounded-large bg-surface-container-low py-4">
              <ScrollView axis="horizontal" aria-label="Action group preview" contentClassName="group-scroll" inert data-group-frame={frame}>
                {segmented ? <Scope {...shared} icons={icons} multiple={multiple} selected={[chosen ? "Bus" : "Input"]}/> :
                  <TrackGroup {...group} {...shared} size="sm" content="Labels" selected={chosen ? ["Music"] : []}/>}
              </ScrollView>
              <figcaption className="text-center text-label-medium">{frame}</figcaption>
            </figure>;
          })}
        </div>
      </section>
      <section className="grid gap-4">
        <h2 className="text-headline-small">Motion</h2>
        <p className="text-body-medium text-on-surface-variant">{segmented ?
          "Single selection slides one fill between equal columns. Multiple choices fade independently. Checkmarks use reserved space so the row stays still." :
          "The inner corners soften into a pill on selection. Switch layouts to compare the spacing and outer corners."} Each press uses the quarter-speed ripple. Reduced motion shows the result immediately.</p>
        <ScrollView axis="horizontal" aria-label="Action group preview" contentClassName="group-scroll">{segmented ? <Scope {...scope} disabled={false} skip={false} label="Motion sample"/> :
          <TrackGroup {...group} disabled={false} skip={false} size="sm" label="Motion sample"/>}</ScrollView>
        <div className="flex flex-wrap items-center gap-4">
          <Button leadingIcon={<RefreshIcon/>} onClick={cycle}>Replay selection</Button>
          {!segmented && <Button variant="tonal" onClick={() => setLayout(layout === "connected" ? "standard" : "connected")}>Switch layout</Button>}
          <Switch checked={theme.motion === "standard"} onChange={e => setTheme({...theme, motion: e.target.checked ? "standard" : "expressive"})}>Standard motion</Switch>
        </div>
      </section>
      {segmented ? <MonitorExample/> : <TransportExample/>}
      <section>
        <h2 className="text-headline-small">Usage</h2>
        <CodeSample className="mt-4">{code.join("\n")}</CodeSample>
      </section>
    </StudyLayout>
  );
}
