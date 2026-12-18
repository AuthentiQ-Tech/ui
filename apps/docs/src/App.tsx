import manifest from "@authentiq-tech/icons/manifest.json";
import {
  Badge,
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  Banner,
  BottomSheet,
  CommandPalette,
  Chip,
  DataTable,
  Dialog,
  EmptyState,
  FileDrop,
  List,
  ListItem,
  Menu,
  LoadingIndicator,
  NavigationRail,
  Progress,
  SideSheet,
  Snackbar,
  SplitButton,
  Stepper,
  Tabs,
  TopAppBar,
  Combobox,
  Divider,
  Fab,
  IconButton,
  Kbd,
  NumberField,
  RadioGroup,
  SegmentedButton,
  Select,
  Slider,
  StatusIndicator,
  Switch,
  TextField,
  Tooltip,
  themeAttributes,
  toast,
  type ThemeAttributeOptions,
} from "@authentiq-tech/web";
import { BusSection, ChannelStrip, createSignal, DecisionReadout, DynamicsEditor, EqEditor, Fader, GainReductionMeter, Knob, LevelMeter, LevelerReadout, LoudnessMeter, Markers, MonitorControls, Pan, ParameterRow, RecordControls, RoutingMatrix, SceneBar, SpectrumAnalyzer, StripBank, Timeline, Transport, TransportToggles, ValueScrubField, type EqBand, type RoutePoint, type StripChannel } from "@authentiq-tech/web/audio";
import * as iconModule from "@authentiq-tech/icons";
import { DashboardFilledIcon, DashboardIcon, HomeFilledIcon, HomeIcon, SearchIcon, SettingsFilledIcon, SettingsIcon } from "@authentiq-tech/icons";
import * as illustrationModule from "@authentiq-tech/icons/illustrations";
import { SetupDeviceIllustration, SetupNameIllustration, SetupRolesIllustration } from "@authentiq-tech/icons/illustrations";
import {
  allColorRoles,
  elevationNames,
  motionTokens,
  shapeNames,
  themeNames,
  typeRoleNames,
  type ContrastLevel,
  type Mode,
  type ThemeName,
} from "@authentiq-tech/tokens/meta";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import inventory from "../../../docs/INVENTORY.md?raw";

const pages = [
  ["/", "Home"],
  ["/icons", "Icons"],
  ["/illustrations", "Illustrations"],
  ["/showcase", "Showcase"],
  ["/inventory", "Inventory"],
  ["/foundations/color", "Color"],
  ["/foundations/type", "Type"],
  ["/foundations/shape", "Shape"],
  ["/foundations/elevation", "Elevation"],
  ["/foundations/motion", "Motion"],
  ["/foundations/state", "State"],
  ["/foundations/realtime", "Real-time"],
  ["/foundations/theming", "Theming"],
  ["/components/button", "Button"],
  ["/components/icon-button", "Icon button"],
  ["/components/button-group", "Button group"],
  ["/components/segmented-button", "Segmented button"],
  ["/components/fab", "FAB"],
  ["/components/checkbox", "Checkbox"],
  ["/components/radio-group", "Radio"],
  ["/components/switch", "Switch"],
  ["/components/badge", "Badge"],
  ["/components/status-indicator", "Status"],
  ["/components/kbd", "Kbd"],
  ["/components/text-field", "Text field"],
  ["/components/number-field", "Number field"],
  ["/components/tooltip", "Tooltip"],
  ["/components/card", "Card"],
  ["/components/divider", "Divider"],
  ["/components/slider", "Slider"],
  ["/components/select", "Select"],
  ["/components/combobox", "Combobox"],
  ["/components/chip", "Chip"],
  ["/components/list", "List"],
  ["/components/data-table", "Data table"],
  ["/components/empty-state", "Empty state"],
  ["/components/banner", "Banner"],
  ["/components/file-drop", "File drop"],
  ["/components/snackbar", "Snackbar"],
  ["/components/progress", "Progress"],
  ["/components/loading-indicator", "Loading"],
  ["/components/dialog", "Dialog"],
  ["/components/menu", "Menu"],
  ["/components/side-sheet", "Side sheet"],
  ["/components/bottom-sheet", "Bottom sheet"],
  ["/components/command-palette", "Commands"],
  ["/components/split-button", "Split button"],
  ["/components/tabs", "Tabs"],
  ["/components/top-app-bar", "Top app bar"],
  ["/components/navigation-rail", "Navigation rail"],
  ["/components/stepper", "Stepper"],
  ["/components/level-meter", "Level meter"],
  ["/components/gain-reduction-meter", "Gain reduction"],
  ["/components/leveler-readout", "Leveler"],
  ["/components/loudness-meter", "Loudness"],
  ["/components/fader", "Fader"],
  ["/components/knob", "Knob"],
  ["/components/pan", "Pan"],
  ["/components/value-scrub-field", "Scrub"],
  ["/components/transport-toggles", "Toggles"],
  ["/components/parameter-row", "Parameter"],
  ["/components/channel-strip", "Channel"],
  ["/components/strip-bank", "Strip bank"],
  ["/components/benchmark", "Benchmark"],
  ["/components/spectrum-analyzer", "Spectrum"],
  ["/components/eq-editor", "EQ"],
  ["/components/dynamics-editor", "Dynamics"],
  ["/components/bus-section", "Bus"],
  ["/components/decision-readout", "Decisions"],
  ["/components/transport", "Transport"],
  ["/components/record-controls", "Record"],
  ["/components/markers", "Markers"],
  ["/components/scene-bar", "Scenes"],
  ["/components/timeline", "Timeline"],
  ["/components/monitor-controls", "Monitor"],
  ["/components/routing-matrix", "Routing"],
] as const;

function sectionFor(path: string): "home" | "foundations" | "components" {
  if (path.startsWith("/foundations/")) return "foundations";
  if (path.startsWith("/components/")) return "components";
  return "home";
}

type Density = NonNullable<ThemeAttributeOptions["density"]>;
type Motion = NonNullable<ThemeAttributeOptions["motion"]>;

function readQuery(): ThemeAttributeOptions {
  const query = new URLSearchParams(window.location.search);
  const theme = themeNames.find((name) => name === query.get("theme")) ?? "default";
  const mode: Mode = query.get("mode") === "dark" ? "dark" : "light";
  const contrastValue = query.get("contrast");
  const contrast: ContrastLevel = contrastValue === "medium" || contrastValue === "high" ? contrastValue : "standard";
  const motion: Motion = query.get("motion") === "standard" ? "standard" : "expressive";
  const density: Density = query.get("density") === "compact" ? "compact" : "default";
  return { theme, mode, contrast, motion, density };
}

function usePath(): [string, (path: string) => void] {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const current = () => {
    const path = window.location.pathname.startsWith(base) ? window.location.pathname.slice(base.length) : window.location.pathname;
    const trimmed = path.replace(/\/$/, "");
    return trimmed === "" ? "/" : trimmed;
  };
  const [path, setPath] = useState(current);
  useEffect(() => {
    const onPop = () => setPath(current());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [base]);
  return [
    path,
    (next) => {
      const url = `${base}${next}${window.location.search}`;
      window.history.pushState({}, "", url);
      setPath(next);
    },
  ];
}

export function App() {
  const [path, go] = usePath();
  const [theme, setTheme] = useState(readQuery);
  const [palette, setPalette] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const section = sectionFor(path);
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>("[aria-current='true']")?.scrollIntoView({ block: "nearest" });
  }, [path]);
  const visible = pages.filter(([href]) => sectionFor(href) === section);
  return (
    <div {...themeAttributes(theme)} className="flex h-screen flex-col bg-background text-on-background">
      <TopAppBar
        title="AuthentiQ UI"
        trailing={
          <>
            <Choice
              label="Theme"
              value={theme.theme}
              options={themeNames.map((name) => [name, name])}
              onChange={(value) => setTheme({ ...theme, theme: value as ThemeName })}
            />
            <Choice
              label="Mode"
              value={theme.mode}
              options={[
                ["light", "light"],
                ["dark", "dark"],
              ]}
              onChange={(value) => setTheme({ ...theme, mode: value as Mode })}
            />
            <Choice
              label="Contrast"
              value={theme.contrast ?? "standard"}
              options={[
                ["standard", "standard"],
                ["medium", "medium"],
                ["high", "high"],
              ]}
              onChange={(value) => setTheme({ ...theme, contrast: value as ContrastLevel })}
            />
            <Choice
              label="Motion"
              value={theme.motion ?? "expressive"}
              options={[
                ["expressive", "expressive"],
                ["standard", "standard"],
              ]}
              onChange={(value) => setTheme({ ...theme, motion: value as Motion })}
            />
            <Choice
              label="Density"
              value={theme.density ?? "default"}
              options={[
                ["default", "default"],
                ["compact", "compact"],
              ]}
              onChange={(value) => setTheme({ ...theme, density: value as Density })}
            />
            <IconButton aria-label="Search pages" icon={<SearchIcon />} onClick={() => setPalette(true)} />
          </>
        }
      />
      <div className="flex min-h-0 flex-1">
        <NavigationRail
          label="Inventory"
          value={section}
          onValueChange={(next) => {
            if (next === section) return;
            if (next === "home") go("/");
            else if (next === "foundations") go("/foundations/color");
            else go("/components/button");
          }}
          items={[
            { value: "home", label: "Home", icon: <HomeIcon />, selectedIcon: <HomeFilledIcon /> },
            { value: "foundations", label: "Foundations", icon: <DashboardIcon />, selectedIcon: <DashboardFilledIcon /> },
            { value: "components", label: "Components", icon: <SettingsIcon />, selectedIcon: <SettingsFilledIcon /> },
          ]}
        />
        <div ref={listRef} className="w-56 shrink-0 overflow-auto border-r border-outline-variant bg-surface-container-low p-2">
          <List>
            {visible.map(([href, label]) => (
              <ListItem key={href} headline={label} selected={path === href} onClick={() => go(href)} />
            ))}
          </List>
        </div>
        <main className="flex min-w-0 flex-1 flex-col gap-6 overflow-auto p-6">
          <Page path={path} themeKey={`${theme.theme}-${theme.mode}-${theme.contrast ?? "standard"}`} />
        </main>
      </div>
      <CommandPalette
        open={palette}
        onOpenChange={setPalette}
        label="Pages"
        items={pages.map(([href, label]) => ({ value: href, label }))}
        onSelect={go}
      />
    </div>
  );
}

function Choice({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: ReadonlyArray<readonly [string, string]>;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex items-center gap-2 text-label-medium">
      {label}
      <select
        aria-label={label}
        className="focus-ring rounded-small bg-surface-container-highest px-2 py-1 text-on-surface"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map(([optionValue, optionLabel]) => (
          <option key={optionValue} value={optionValue}>
            {optionLabel}
          </option>
        ))}
      </select>
    </label>
  );
}

function Page({ path, themeKey }: { path: string; themeKey: string }) {
  if (path === "/icons") return <Gallery key="icons" scenes={false} />;
  if (path === "/illustrations") return <Gallery key="illustrations" scenes />;
  if (path === "/showcase") return <ShowcasePage />;
  if (path === "/inventory") return <InventoryPage />;
  if (path === "/foundations/color") return <ColorPage themeKey={themeKey} />;
  if (path === "/foundations/type") return <TypePage />;
  if (path === "/foundations/shape") return <ShapePage />;
  if (path === "/foundations/elevation") return <ElevationPage />;
  if (path === "/foundations/motion") return <MotionPage />;
  if (path === "/foundations/state") return <StatePage />;
  if (path === "/foundations/realtime") return <RealtimePage />;
  if (path === "/foundations/theming") return <ThemingPage />;
  if (path === "/components/button") return <ButtonPage />;
  if (path === "/components/icon-button") return <IconButtonPage />;
  if (path === "/components/button-group") return <ButtonGroupPage />;
  if (path === "/components/segmented-button") return <SegmentedButtonPage />;
  if (path === "/components/fab") return <FabPage />;
  if (path === "/components/checkbox") return <CheckboxPage />;
  if (path === "/components/radio-group") return <RadioGroupPage />;
  if (path === "/components/switch") return <SwitchPage />;
  if (path === "/components/badge") return <BadgePage />;
  if (path === "/components/status-indicator") return <StatusIndicatorPage />;
  if (path === "/components/kbd") return <KbdPage />;
  if (path === "/components/text-field") return <TextFieldPage />;
  if (path === "/components/number-field") return <NumberFieldPage />;
  if (path === "/components/tooltip") return <TooltipPage />;
  if (path === "/components/card") return <CardPage />;
  if (path === "/components/divider") return <DividerPage />;
  if (path === "/components/slider") return <SliderPage />;
  if (path === "/components/select") return <SelectPage />;
  if (path === "/components/combobox") return <ComboboxPage />;
  if (path === "/components/chip") return <ChipPage />;
  if (path === "/components/list") return <ListPage />;
  if (path === "/components/data-table") return <DataTablePage />;
  if (path === "/components/empty-state") return <EmptyStatePage />;
  if (path === "/components/banner") return <BannerPage />;
  if (path === "/components/file-drop") return <FileDropPage />;
  if (path === "/components/snackbar") return <SnackbarPage />;
  if (path === "/components/progress") return <ProgressPage />;
  if (path === "/components/loading-indicator") return <LoadingIndicatorPage />;
  if (path === "/components/dialog") return <DialogPage />;
  if (path === "/components/menu") return <MenuPage />;
  if (path === "/components/side-sheet") return <SideSheetPage />;
  if (path === "/components/bottom-sheet") return <BottomSheetPage />;
  if (path === "/components/command-palette") return <CommandPalettePage />;
  if (path === "/components/split-button") return <SplitButtonPage />;
  if (path === "/components/tabs") return <TabsPage />;
  if (path === "/components/top-app-bar") return <TopAppBarPage />;
  if (path === "/components/navigation-rail") return <NavigationRailPage />;
  if (path === "/components/stepper") return <StepperPage />;
  if (path === "/components/level-meter") return <LevelMeterPage />;
  if (path === "/components/gain-reduction-meter") return <GainReductionPage />;
  if (path === "/components/leveler-readout") return <LevelerPage />;
  if (path === "/components/loudness-meter") return <LoudnessPage />;
  if (path === "/components/fader") return <FaderPage />;
  if (path === "/components/knob") return <KnobPage />;
  if (path === "/components/pan") return <PanPage />;
  if (path === "/components/value-scrub-field") return <ScrubPage />;
  if (path === "/components/transport-toggles") return <TogglesPage />;
  if (path === "/components/parameter-row") return <ParameterPage />;
  if (path === "/components/channel-strip") return <ChannelPage />;
  if (path === "/components/strip-bank") return <StripBankPage />;
  if (path === "/components/benchmark") return <BenchmarkPage />;
  if (path === "/components/spectrum-analyzer") return <SpectrumPage />;
  if (path === "/components/eq-editor") return <EqPage />;
  if (path === "/components/dynamics-editor") return <DynamicsPage />;
  if (path === "/components/bus-section") return <BusPage />;
  if (path === "/components/decision-readout") return <DecisionsPage />;
  if (path === "/components/transport") return <TransportPage />;
  if (path === "/components/record-controls") return <RecordPage />;
  if (path === "/components/markers") return <MarkersPage />;
  if (path === "/components/scene-bar") return <ScenesPage />;
  if (path === "/components/timeline") return <TimelinePage />;
  if (path === "/components/monitor-controls") return <MonitorPage />;
  if (path === "/components/routing-matrix") return <RoutingPage />;
  return (
    <section className="flex flex-col gap-3">
      <h1 className="text-headline-medium">Inventory</h1>
      <p className="text-body-large max-w-3xl">
        Every page mounts real components. Foundations show the current theme. Component pages grow as each batch lands.
      </p>
    </section>
  );
}

function Section({ title, children, artwork }: { title: string; children: ReactNode; artwork?: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex max-w-3xl items-center justify-between gap-4">
        <h1 className="text-headline-small">{title}</h1>
        {artwork}
      </div>
      {children}
    </section>
  );
}

function ColorPage({ themeKey }: { themeKey: string }) {
  const [hex, setHex] = useState<Record<string, string>>({});
  useEffect(() => {
    const root = document.querySelector("[data-theme]");
    if (!root) return;
    const style = getComputedStyle(root);
    const next: Record<string, string> = {};
    for (const role of allColorRoles) next[role] = style.getPropertyValue(`--md-sys-color-${role}`).trim();
    setHex(next);
  }, [themeKey]);
  return (
    <Section title="Color roles" artwork={<illustrationModule.FoundationsIllustration className="w-32 max-w-1/3 text-primary" animate={false} hover="self" />}>
      <ul className="grid grid-cols-2 gap-3">
        {allColorRoles.map((role) => (
          <li key={role} className="flex items-center gap-3 rounded-medium bg-surface-container p-3">
            <span className="size-10 rounded-small border border-outline-variant" style={{ background: `var(--md-sys-color-${role})` }} />
            <span className="flex flex-col">
              <span className="text-label-large">{role}</span>
              <span className="text-body-small text-on-surface-variant">{hex[role] ?? ""}</span>
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

const typeClass = {
  "display-large": "text-display-large",
  "display-medium": "text-display-medium",
  "display-small": "text-display-small",
  "headline-large": "text-headline-large",
  "headline-medium": "text-headline-medium",
  "headline-small": "text-headline-small",
  "title-large": "text-title-large",
  "title-medium": "text-title-medium",
  "title-small": "text-title-small",
  "body-large": "text-body-large",
  "body-medium": "text-body-medium",
  "body-small": "text-body-small",
  "label-large": "text-label-large",
  "label-medium": "text-label-medium",
  "label-small": "text-label-small",
} as const;

function TypePage() {
  return (
    <Section title="Type scale">
      <ul className="flex flex-col gap-2">
        {typeRoleNames.map((role) => (
          <li key={role} className={typeClass[role]}>
            {role}
          </li>
        ))}
      </ul>
    </Section>
  );
}

const shapeClass = {
  none: "rounded-none",
  "extra-small": "rounded-extra-small",
  small: "rounded-small",
  medium: "rounded-medium",
  large: "rounded-large",
  "large-increased": "rounded-large-increased",
  "extra-large": "rounded-extra-large",
  "extra-large-increased": "rounded-extra-large-increased",
  "extra-extra-large": "rounded-extra-extra-large",
  full: "rounded-full",
} as const;

function ShapePage() {
  return (
    <Section title="Shape">
      <ul className="flex flex-wrap gap-4">
        {shapeNames.map((name) => (
          <li key={name} className={`flex size-16 items-center justify-center bg-primary-container text-label-small text-on-primary-container ${shapeClass[name]}`}>
            {name}
          </li>
        ))}
      </ul>
    </Section>
  );
}

const elevationClass = {
  level0: "shadow-level0",
  level1: "shadow-level1",
  level2: "shadow-level2",
  level3: "shadow-level3",
  level4: "shadow-level4",
  level5: "shadow-level5",
} as const;

function ElevationPage() {
  return (
    <Section title="Elevation">
      <ul className="flex flex-wrap gap-4">
        {elevationNames.map((name) => (
          <li key={name} className={`rounded-medium bg-surface-container-low px-4 py-6 text-label-medium ${elevationClass[name]}`}>
            {name}
          </li>
        ))}
      </ul>
    </Section>
  );
}

const motionClass = {
  "fast-spatial": "motion-fast-spatial",
  "default-spatial": "motion-default-spatial",
  "slow-spatial": "motion-slow-spatial",
  "fast-effects": "motion-fast-effects",
  "default-effects": "motion-default-effects",
  "slow-effects": "motion-slow-effects",
} as const;

function MotionPage() {
  const [on, setOn] = useState(true);
  return (
    <Section title="Motion">
      <Button onClick={() => setOn((value) => !value)}>Replay</Button>
      <ul className="flex flex-col gap-3">
        {motionTokens.map((token) => (
          <li key={`${token}-${String(on)}`} className={`${motionClass[token]} rounded-medium bg-primary px-4 py-2 text-on-primary`} style={{ translate: on ? "0 0" : "2rem 0" }}>
            {token}
          </li>
        ))}
      </ul>
    </Section>
  );
}

function StatePage() {
  return (
    <Section title="State layers">
      <Button>Hover, press, and focus this button</Button>
      <p className="text-body-medium">The state layer and focus ring come from the token CSS. Disabled content uses on-surface at 38 percent.</p>
      <Button disabled>Disabled</Button>
    </Section>
  );
}

function RealtimePage() {
  return (
    <Section title="Real-time">
      <p className="text-body-large max-w-3xl">
        Meters subscribe to a Signal and draw on requestAnimationFrame. Pass a plain value in tests. The contract is exported from @authentiq-tech/web/audio.
      </p>
    </Section>
  );
}

function ThemingPage() {
  return (
    <Section title="Theming">
      <p className="text-body-large max-w-3xl">
        Spread themeAttributes on a subtree. data-theme, data-mode, data-contrast, data-motion, and data-density select the generated CSS. The bar above writes those attributes.
      </p>
    </Section>
  );
}

function ButtonPage() {
  const [on, setOn] = useState(false);
  return (
    <Section title="Button">
      <div className="flex flex-wrap gap-3">
        <Button>Filled</Button>
        <Button variant="tonal">Tonal</Button>
        <Button variant="elevated">Elevated</Button>
        <Button variant="outlined">Outlined</Button>
        <Button variant="text">Text</Button>
        <Button disabled>Disabled</Button>
        <Button selected={on} onClick={() => setOn((value) => !value)}>
          {on ? "Live" : "Standby"}
        </Button>
      </div>
    </Section>
  );
}

function ButtonGroupPage() {
  const [selected, setSelected] = useState("play");
  return (
    <Section title="Button group">
      <ButtonGroup aria-label="Transport">
        {["back", "play", "forward"].map((name) => (
          <Button key={name} variant="outlined" selected={selected === name} onClick={() => setSelected(name)}>
            {name}
          </Button>
        ))}
      </ButtonGroup>
      <ButtonGroup aria-label="Edit" variant="standard">
        <Button variant="text">Undo</Button>
        <Button variant="text">Redo</Button>
      </ButtonGroup>
    </Section>
  );
}

function SegmentedButtonPage() {
  const [scope, setScope] = useState("input");
  const [meters, setMeters] = useState<string[]>(["peak"]);
  return (
    <Section title="Segmented button">
      <SegmentedButton
        aria-label="Scope"
        selection="single"
        value={scope}
        onValueChange={setScope}
        items={[
          { value: "input", label: "Input" },
          { value: "bus", label: "Bus" },
          { value: "output", label: "Output" },
        ]}
      />
      <SegmentedButton
        aria-label="Meters"
        selection="multiple"
        value={meters}
        onValueChange={setMeters}
        items={[
          { value: "peak", label: "Peak" },
          { value: "rms", label: "RMS" },
        ]}
      />
    </Section>
  );
}

function FabPage() {
  return (
    <Section title="FAB">
      <div className="flex flex-wrap items-center gap-4">
        <Fab aria-label="Add small" size="sm" icon={<Mark />} />
        <Fab aria-label="Add" icon={<Mark />} />
        <Fab aria-label="Add large" size="lg" variant="primary-container" icon={<Mark />} />
        <Fab aria-label="Add extra large" size="xl" variant="secondary-container" icon={<Mark />} />
        <Fab aria-label="Add disabled" disabled icon={<Mark />} />
      </div>
    </Section>
  );
}

function CheckboxPage() {
  const [archive, setArchive] = useState(false);
  return (
    <Section title="Checkbox">
      <Checkbox checked={archive} onChange={(event) => setArchive(event.target.checked)}>
        Archive the take
      </Checkbox>
      <Checkbox indeterminate>All tracks</Checkbox>
      <Checkbox error>Confirm delete</Checkbox>
      <Checkbox disabled>Locked</Checkbox>
    </Section>
  );
}

function RadioGroupPage() {
  const [value, setValue] = useState("analog");
  return (
    <Section title="Radio">
      <RadioGroup
        aria-label="Input"
        value={value}
        onValueChange={setValue}
        items={[
          { value: "analog", label: "Analog" },
          { value: "digital", label: "Digital", disabled: true },
          { value: "dante", label: "Dante" },
        ]}
      />
    </Section>
  );
}

function SwitchPage() {
  const [meters, setMeters] = useState(false);
  return (
    <Section title="Switch">
      <Switch checked={meters} onChange={(event) => setMeters(event.target.checked)}>
        Show meters
      </Switch>
      <Switch disabled>Locked</Switch>
    </Section>
  );
}

function BadgePage() {
  return (
    <Section title="Badge">
      <span className="inline-flex items-center gap-2 text-body-medium">
        Unread
        <Badge />
      </span>
      <span className="inline-flex items-center gap-2 text-body-medium">
        Alerts
        <Badge count={3} />
      </span>
      <span className="inline-flex items-center gap-2 text-body-medium">
        Overflow
        <Badge count={1200} />
      </span>
    </Section>
  );
}

function StatusIndicatorPage() {
  return (
    <Section title="Status">
      <StatusIndicator>Idle</StatusIndicator>
      <StatusIndicator status="info">Syncing</StatusIndicator>
      <StatusIndicator status="success">Connected</StatusIndicator>
      <StatusIndicator status="warning">Hot</StatusIndicator>
      <StatusIndicator status="error">Clipped</StatusIndicator>
    </Section>
  );
}

function KbdPage() {
  return (
    <Section title="Kbd">
      <span className="inline-flex items-center gap-1 text-body-medium">
        Mute
        <Kbd>Shift</Kbd>
        <Kbd>M</Kbd>
      </span>
    </Section>
  );
}

function TextFieldPage() {
  const [session, setSession] = useState("");
  return (
    <Section title="Text field">
      <div className="flex max-w-sm flex-col gap-6">
      <TextField label="Session" supportingText="Shown on the slate" value={session} onChange={(event) => setSession(event.target.value)} clearable />
      <TextField label="Notes" variant="filled" />
      <TextField label="Take" error errorText="Name the session" />
      <TextField label="Secret" type="password" />
      <TextField label="Locked" disabled supportingText="Read only" />
      </div>
    </Section>
  );
}

function NumberFieldPage() {
  const [gain, setGain] = useState<number | null>(0);
  return (
    <Section title="Number field">
      <div className="max-w-sm">
        <NumberField label="Gain" unit="dB" value={gain} onValueChange={setGain} />
      </div>
    </Section>
  );
}

function TooltipPage() {
  return (
    <Section title="Tooltip">
      <Tooltip content="Mute the channel">
        <Button>Channel</Button>
      </Tooltip>
      <Tooltip variant="rich" title="On air" content="The bus is live." action={<Button variant="text">Dismiss</Button>}>
        <Button variant="outlined">Live</Button>
      </Tooltip>
    </Section>
  );
}

function CardPage() {
  return (
    <Section title="Card">
      <div className="grid max-w-3xl grid-cols-3 gap-4">
        <Card>
          <p className="text-title-medium">Filled</p>
          <p className="text-body-medium text-on-surface-variant">Sunday mix</p>
        </Card>
        <Card variant="elevated">
          <p className="text-title-medium">Elevated</p>
          <p className="text-body-medium text-on-surface-variant">Sunday mix</p>
        </Card>
        <Card variant="outlined">
          <p className="text-title-medium">Outlined</p>
          <p className="text-body-medium text-on-surface-variant">Sunday mix</p>
        </Card>
      </div>
    </Section>
  );
}

function DividerPage() {
  return (
    <Section title="Divider">
      <div className="flex w-80 flex-col gap-3">
        <p className="text-body-medium">Inputs</p>
        <Divider />
        <p className="text-body-medium">Buses</p>
      </div>
      <div className="flex h-10 items-center gap-3">
        <span className="text-body-medium">Left</span>
        <Divider orientation="vertical" />
        <span className="text-body-medium">Right</span>
      </div>
    </Section>
  );
}

function SliderPage() {
  const [trim, setTrim] = useState(40);
  const [span, setSpan] = useState<[number, number]>([20, 70]);
  return (
    <Section title="Slider">
      <div className="max-w-sm">
        <Slider label="Trim" min={0} max={100} value={trim} onValueChange={setTrim} showValue />
      </div>
      <div className="max-w-sm">
        <Slider label="Band" min={0} max={100} step={10} marks range value={span} onValueChange={setSpan} />
      </div>
    </Section>
  );
}

function SelectPage() {
  const [source, setSource] = useState("mic");
  return (
    <Section title="Select">
      <div className="max-w-sm">
        <Select
          label="Source"
          value={source}
          onValueChange={setSource}
          items={[
            { value: "mic", label: "Mic" },
            { value: "line", label: "Line", disabled: true },
            { value: "dante", label: "Dante" },
          ]}
        />
      </div>
    </Section>
  );
}

function ComboboxPage() {
  const [preset, setPreset] = useState("hall");
  return (
    <Section title="Combobox">
      <div className="max-w-sm">
        <Combobox
          label="Preset"
          value={preset}
          onValueChange={setPreset}
          items={[
            { value: "hall", label: "Hall" },
            { value: "room", label: "Room" },
            { value: "plate", label: "Plate" },
          ]}
        />
      </div>
    </Section>
  );
}

function ChipPage() {
  const [vocal, setVocal] = useState(true);
  return (
    <Section title="Chip">
      <div className="flex flex-wrap gap-2">
        <Chip>Share</Chip>
        <Chip variant="filter" selected={vocal} onClick={() => setVocal((value) => !value)}>
          Vocal
        </Chip>
        <Chip variant="suggestion">Hall</Chip>
        <Chip variant="input" onRemove={() => undefined}>
          Plate
        </Chip>
      </div>
    </Section>
  );
}

function ListPage() {
  const [selected, setSelected] = useState("lead");
  return (
    <Section title="List">
      <div className="max-w-sm">
        <List>
          <ListItem headline="Lead vocal" supporting="Take 2" selected={selected === "lead"} onClick={() => setSelected("lead")} />
          <ListItem headline="Room" supporting="Plate" selected={selected === "room"} onClick={() => setSelected("room")} />
        </List>
      </div>
    </Section>
  );
}

function DataTablePage() {
  const [direction, setDirection] = useState<"ascending" | "descending">("ascending");
  const rows = [
    { id: "main", name: "Main" },
    { id: "fold", name: "Foldback" },
  ].sort((left, right) => (direction === "ascending" ? left.name.localeCompare(right.name) : right.name.localeCompare(left.name)));
  return (
    <Section title="Data table">
      <DataTable
        label="Buses"
        sort={{ column: "name", direction }}
        onSort={() => setDirection((value) => (value === "ascending" ? "descending" : "ascending"))}
        rows={rows}
        columns={[{ id: "name", header: "Bus", cell: (row) => row.name }]}
      />
    </Section>
  );
}

function EmptyStatePage() {
  return (
    <Section title="Empty state">
      <EmptyState title="Nothing recorded" supporting="Arm a channel to start." action={<Button>Arm</Button>} />
    </Section>
  );
}

function BannerPage() {
  return (
    <Section title="Banner">
      <div className="flex max-w-xl flex-col gap-3">
        <Banner>The engine is connected.</Banner>
        <Banner tone="success">The take was saved.</Banner>
        <Banner tone="warning">Autosave is off</Banner>
        <Banner tone="error">The license has expired.</Banner>
      </div>
    </Section>
  );
}

function FileDropPage() {
  const [name, setName] = useState("No file yet");
  return (
    <Section title="File drop">
      <div className="max-w-sm">
        <FileDrop label="Session file" hint="WAV or AIFF" onFiles={(files) => setName(files[0]?.name ?? "No file yet")}>
          <span className="text-body-small text-on-surface-variant">{name}</span>
        </FileDrop>
      </div>
    </Section>
  );
}

function SnackbarPage() {
  return (
    <Section title="Snackbar">
      <div className="flex flex-col items-start gap-4">
        <Button onClick={() => toast("Take saved", { label: "Undo", onAction: () => undefined, duration: 0 })}>Save take</Button>
        <Snackbar />
      </div>
    </Section>
  );
}

function ProgressPage() {
  return (
    <Section title="Progress">
      <div className="flex max-w-sm flex-col gap-6">
        <Progress label="Analysis" value={40} />
        <Progress label="Mixdown" value={55} wavy size="large" />
        <Progress label="Export" />
        <Progress label="Bounce" value={70} shape="circular" />
      </div>
    </Section>
  );
}

function LoadingIndicatorPage() {
  return (
    <Section title="Loading">
      <div className="flex gap-4">
        <LoadingIndicator label="Rendering" />
        <LoadingIndicator label="Contained" contained />
      </div>
    </Section>
  );
}

function DialogPage() {
  const [open, setOpen] = useState(false);
  return (
    <Section title="Dialog">
      <div className="flex">
        <Button onClick={() => setOpen(true)}>Review take</Button>
      </div>
      <Dialog open={open} onOpenChange={setOpen} title="Delete the take" actions={<Button onClick={() => setOpen(false)}>Keep</Button>}>
        This removes the take.
      </Dialog>
    </Section>
  );
}

function MenuPage() {
  const [choice, setChoice] = useState("None");
  return (
    <Section title="Menu">
      <Menu
        label="Marker menu"
        onSelect={setChoice}
        items={[
          { value: "sermon", label: "Sermon" },
          { value: "locked", label: "Locked", disabled: true },
        ]}
      />
      <p className="text-body-medium text-on-surface-variant">{choice}</p>
    </Section>
  );
}

function SideSheetPage() {
  const [open, setOpen] = useState(false);
  return (
    <Section title="Side sheet">
      <div className="flex">
        <Button onClick={() => setOpen(true)}>Open inspector</Button>
      </div>
      <SideSheet open={open} onOpenChange={setOpen} title="Inspector">
        Channel notes
      </SideSheet>
    </Section>
  );
}

function BottomSheetPage() {
  const [open, setOpen] = useState(false);
  return (
    <Section title="Bottom sheet">
      <div className="flex">
        <Button onClick={() => setOpen(true)}>Open levels</Button>
      </div>
      <BottomSheet open={open} onOpenChange={setOpen} title="Levels">
        Output
      </BottomSheet>
    </Section>
  );
}

function CommandPalettePage() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState("None");
  return (
    <Section title="Commands">
      <div className="flex">
        <Button onClick={() => setOpen(true)}>Open commands</Button>
      </div>
      <p className="text-body-medium text-on-surface-variant">{choice}</p>
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        label="Commands"
        onSelect={setChoice}
        items={[
          { value: "save", label: "Save mix" },
          { value: "bounce", label: "Bounce mix" },
        ]}
      />
    </Section>
  );
}

function TabsPage() {
  const [value, setValue] = useState("mix");
  return (
    <Section title="Tabs">
      <Tabs
        label="Inspector"
        value={value}
        onValueChange={setValue}
        items={[
          { value: "mix", label: "Mix" },
          { value: "takes", label: "Takes" },
        ]}
      />
      <p className="text-body-medium text-on-surface-variant">{value}</p>
    </Section>
  );
}

function TopAppBarPage() {
  return (
    <Section title="Top app bar">
      <TopAppBar title="Rehearsal" subtitle="Sunday" />
    </Section>
  );
}

function NavigationRailPage() {
  const [value, setValue] = useState("board");
  return (
    <Section title="Navigation rail">
      <NavigationRail
        label="Sections"
        value={value}
        onValueChange={setValue}
        items={[
          { value: "board", label: "Board", icon: <HomeIcon />, selectedIcon: <HomeFilledIcon /> },
          { value: "library", label: "Library", icon: <SettingsIcon />, selectedIcon: <SettingsFilledIcon /> },
        ]}
      />
    </Section>
  );
}

function StepperPage() {
  const [value, setValue] = useState("name");
  const art =
    value === "device" ? (
      <SetupDeviceIllustration className="w-40" />
    ) : value === "roles" ? (
      <SetupRolesIllustration className="w-40" />
    ) : (
      <SetupNameIllustration className="w-40" />
    );
  return (
    <Section title="Stepper">
      <Stepper
        label="Setup"
        value={value}
        onValueChange={setValue}
        steps={[
          { value: "name", label: "Name" },
          { value: "device", label: "Device" },
          { value: "roles", label: "Roles" },
        ]}
      />
      {art}
    </Section>
  );
}

function LevelMeterPage() {
  return (
    <Section title="Level meter">
      <div className="flex items-end gap-6">
        <LevelMeter label="Vocal" level={-12} scale />
        <LevelMeter label="Stereo" level={-18} levelRight={-8} orientation="horizontal" className="w-64" />
      </div>
    </Section>
  );
}

function GainReductionPage() {
  return (
    <Section title="Gain reduction">
      <GainReductionMeter label="Compressor" reduction={6} />
    </Section>
  );
}

function LevelerPage() {
  return (
    <Section title="Leveler">
      <LevelerReadout label="Leveler" value={-8} />
    </Section>
  );
}

function LoudnessPage() {
  return (
    <Section title="Loudness">
      <LoudnessMeter label="Program" momentary={-14} shortTerm={-16} integrated={-18} />
    </Section>
  );
}

function FaderPage() {
  const [value, setValue] = useState(-12);
  return (
    <Section title="Fader">
      <Fader label="Channel" value={value} onLive={setValue} onCommit={setValue} step={1} ghost={0} />
    </Section>
  );
}

function KnobPage() {
  const [value, setValue] = useState(-3);
  return (
    <Section title="Knob">
      <Knob label="Makeup" min={-12} max={12} step={1} unit="dB" taper="fader" value={value} onLive={setValue} onCommit={setValue} />
    </Section>
  );
}

function PanPage() {
  const [value, setValue] = useState(0);
  return (
    <Section title="Pan">
      <Pan label="Pan" value={value} onLive={setValue} onCommit={setValue} step={1} />
    </Section>
  );
}

function ScrubPage() {
  const [value, setValue] = useState(-6);
  return (
    <Section title="Scrub">
      <ValueScrubField label="Threshold" min={-60} max={0} step={1} unit="dB" taper="fader" value={value} onLive={setValue} onCommit={setValue} />
    </Section>
  );
}

function TogglesPage() {
  const [mute, setMute] = useState(false);
  const [solo, setSolo] = useState(false);
  const [bypass, setBypass] = useState(false);
  const [linked, setLinked] = useState(true);
  return (
    <Section title="Toggles">
      <TransportToggles
        label="Vocal channel"
        mute={mute}
        solo={solo}
        bypass={bypass}
        linked={linked}
        onMuteChange={setMute}
        onSoloChange={setSolo}
        onBypassChange={setBypass}
        onLinkedChange={setLinked}
      />
    </Section>
  );
}

function ChannelPage() {
  const [fader, setFader] = useState(-6);
  const [pan, setPan] = useState(0);
  const [mute, setMute] = useState(false);
  const [solo, setSolo] = useState(false);
  return (
    <Section title="Channel">
      <ChannelStrip
        name="Pulpit"
        level={-12}
        fader={fader}
        pan={pan}
        mute={mute}
        solo={solo}
        onFaderLive={setFader}
        onFaderCommit={setFader}
        onPanLive={setPan}
        onPanCommit={setPan}
        onMuteChange={setMute}
        onSoloChange={setSolo}
      />
    </Section>
  );
}

function StripBankPage() {
  const [channels, setChannels] = useState<StripChannel[]>([
    { id: "aisle", name: "Aisle", level: -18, fader: -6, pan: -20, mute: false, solo: false },
    { id: "boom", name: "Boom", level: -12, fader: -3, pan: 20, mute: false, solo: false },
  ]);
  function patch(id: string, next: Partial<StripChannel>) {
    setChannels((current) => current.map((channel) => (channel.id === id ? { ...channel, ...next } : channel)));
  }
  return (
    <Section title="Strip bank">
      <StripBank
        label="Channels"
        groups={[{ id: "room", label: "Room", channels }]}
        onFaderLive={(id, value) => patch(id, { fader: value })}
        onFaderCommit={(id, value) => patch(id, { fader: value })}
        onPanLive={(id, value) => patch(id, { pan: value })}
        onPanCommit={(id, value) => patch(id, { pan: value })}
        onMuteChange={(id, value) => patch(id, { mute: value })}
        onSoloChange={(id, value) => patch(id, { solo: value })}
      />
    </Section>
  );
}

function BenchmarkPage() {
  const signals = useMemo(() => Array.from({ length: 48 }, () => createSignal(-18)), []);
  const [median, setMedian] = useState(0);
  const samples = useRef<number[]>([]);
  const channels = useMemo<StripChannel[]>(
    () =>
      signals.map((level, index) => ({
        id: `ch-${index}`,
        name: `Ch ${index + 1}`,
        level,
        fader: -6,
        pan: 0,
        mute: false,
        solo: false,
      })),
    [signals],
  );
  useEffect(() => {
    const id = window.setInterval(() => {
      const tick = Date.now() / 40;
      signals.forEach((signal, index) => signal.set(-10 - ((tick + index) % 40)));
    }, 33);
    return () => window.clearInterval(id);
  }, [signals]);
  return (
    <Section title="Benchmark">
      <p className="text-body-medium text-on-surface-variant">Median paint {median.toFixed(2)} ms across 48 strips.</p>
      <StripBank
        label="Benchmark"
        groups={[{ id: "all", label: "All", channels }]}
        onFaderLive={() => undefined}
        onFaderCommit={() => undefined}
        onPanLive={() => undefined}
        onPanCommit={() => undefined}
        onMuteChange={() => undefined}
        onSoloChange={() => undefined}
        onFrame={(ms) => {
          samples.current.push(ms);
          if (samples.current.length < 30) return;
          const sorted = [...samples.current].sort((a, b) => a - b);
          const mid = sorted[Math.floor(sorted.length / 2)] ?? 0;
          samples.current = [];
          setMedian(mid);
        }}
      />
    </Section>
  );
}

const spectrumBins = [-48, -42, -36, -28, -22, -16, -12, -18, -24, -30, -38, -46];

function SpectrumPage() {
  return (
    <Section title="Spectrum">
      <SpectrumAnalyzer label="Vocal spectrum" bins={spectrumBins} />
    </Section>
  );
}

function EqPage() {
  const [bands, setBands] = useState<EqBand[]>([
    { id: "Low", frequency: 120, gain: 2 },
    { id: "Presence", frequency: 4000, gain: 3 },
  ]);
  return (
    <Section title="EQ">
      <EqEditor
        label="Vocal EQ"
        bands={bands}
        onBandLive={(id, gain) => setBands((current) => current.map((band) => (band.id === id ? { ...band, gain } : band)))}
        onBandCommit={(id, gain) => setBands((current) => current.map((band) => (band.id === id ? { ...band, gain } : band)))}
      />
    </Section>
  );
}

function DynamicsPage() {
  const [threshold, setThreshold] = useState(-18);
  const [ratio, setRatio] = useState(4);
  return (
    <Section title="Dynamics">
      <DynamicsEditor
        label="Vocal dynamics"
        threshold={threshold}
        ratio={ratio}
        onThresholdLive={setThreshold}
        onThresholdCommit={setThreshold}
        onRatioLive={setRatio}
        onRatioCommit={setRatio}
      />
    </Section>
  );
}

function BusPage() {
  return (
    <Section title="Bus">
      <BusSection label="Outputs" buses={[{ id: "house", name: "House", level: -12 }, { id: "stream", name: "Stream", level: -18 }]} />
    </Section>
  );
}

function DecisionsPage() {
  return (
    <Section title="Decisions">
      <DecisionReadout label="Decisions" speech="open" duck="music" ride="vocal" />
    </Section>
  );
}

function TransportPage() {
  const [playing, setPlaying] = useState(false);
  const [looping, setLooping] = useState(false);
  return (
    <Section title="Transport">
      <Transport
        label="Session transport"
        playing={playing}
        looping={looping}
        onPlayChange={setPlaying}
        onStop={() => setPlaying(false)}
        onLoopChange={setLooping}
        onSeekBack={() => undefined}
        onSeekForward={() => undefined}
        onSkipStart={() => undefined}
      />
    </Section>
  );
}

function RecordPage() {
  const [recording, setRecording] = useState(false);
  return (
    <Section title="Record">
      <RecordControls label="Take" recording={recording} onRecordChange={setRecording} />
    </Section>
  );
}

function MarkersPage() {
  return (
    <Section title="Markers">
      <Markers label="Cues" markers={[{ id: "sermon", kind: "sermon", label: "Sermon start" }, { id: "prayer", kind: "prayer", label: "Prayer" }]} onSelect={() => undefined} />
    </Section>
  );
}

function ScenesPage() {
  const [selected, setSelected] = useState("welcome");
  return (
    <Section title="Scenes">
      <SceneBar
        label="Service"
        selected={selected}
        onSelect={setSelected}
        scenes={[
          { id: "welcome", label: "Welcome" },
          { id: "message", label: "Message" },
        ]}
      />
    </Section>
  );
}

const meanings = new Map(manifest.icons.map((item) => [
  item.import.split(" ")[2],
  [
    item.meaning,
    "channelRole" in item && item.channelRole,
    "sourceKind" in item && item.sourceKind && `Source · ${item.sourceKind}`,
    "markerShortcut" in item && item.markerShortcut && `Mix Lab shortcut · ${item.markerShortcut}`,
  ].filter(Boolean).join(" · "),
]));

function MotionPair({ start, end, Shape }: {
  start: string;
  end: string;
  Shape: typeof iconModule.PlayPauseMorph;
}) {
  const [active, setActive] = useState(false);
  return (
    <button className="focus-ring rounded-large bg-primary-container p-4 text-on-primary-container" onClick={() => setActive(!active)}>
      <Shape active={active} hover="parent" className="size-16" />
      <span className="block text-label-large">{active ? end : start} → {active ? start : end}</span>
    </button>
  );
}

function MotionPreview() {
  const [motion, setMotion] = useState<false | "enter" | "exit">(false);
  const shown = motion !== "exit";
  return (
    <div className="flex max-w-3xl flex-col gap-4">
      <h2 className="text-title-large">Line icons and tinted illustrations</h2>
      <p>Hover the controls or focus them with the keyboard. Select a shape to see it change.</p>
      <div className="grid gap-3 sm:grid-cols-3">
        <MotionPair start="Menu" end="Close" Shape={iconModule.MenuCloseMorph} />
        <MotionPair start="Expand" end="Collapse" Shape={iconModule.ExpandCollapseMorph} />
        <MotionPair start="Fullscreen" end="Exit fullscreen" Shape={iconModule.FullscreenExitMorph} />
        <MotionPair start="Show" end="Hide" Shape={iconModule.VisibilityOffMorph} />
        <MotionPair start="Left" end="Right" Shape={iconModule.ChevronLeftChevronRightMorph} />
        <MotionPair start="Home" end="Back" Shape={iconModule.HomeBackMorph} />
        <MotionPair start="Play" end="Pause" Shape={iconModule.PlayPauseMorph} />
        <button className="focus-ring rounded-large bg-primary-container p-4 text-on-primary-container" onClick={() => setMotion(shown ? "exit" : "enter")}>
          <span className="block"><SetupDeviceIllustration className="mx-auto w-40 max-w-full" hover="grandparent" animate={motion} /></span>
          <span className="block text-label-large">{shown ? "Hide input device" : "Show input device"}</span>
        </button>
        <MotionPair start="Down" end="Up" Shape={iconModule.ChevronDownChevronUpMorph} />
        <MotionPair start="Record" end="Stop" Shape={iconModule.RecordStopMorph} />
        <MotionPair start="Link" end="Unlink" Shape={iconModule.LinkUnlinkMorph} />
        <MotionPair start="Speaker" end="Mute" Shape={iconModule.SpeakerMuteMorph} />
        <MotionPair start="Mic" end="Mic off" Shape={iconModule.MicOffMorph} />
        <MotionPair start="Input" end="Output" Shape={iconModule.InputOutputMorph} />
        <MotionPair start="Store" end="Recall" Shape={iconModule.SceneStoreRecallMorph} />
        <MotionPair start="Import" end="Export" Shape={iconModule.PresetImportExportMorph} />
        <MotionPair start="Compressor" end="Expander" Shape={iconModule.CompressorExpanderMorph} />
      </div>
      <p className="text-body-small">Set hover to self, parent, or grandparent. Keep HomeBackMorph or PlayPauseMorph mounted and toggle active. Use animate="enter" or "exit" for visibility. Reduced motion shows the destination immediately.</p>
    </div>
  );
}

const illustrationInfo = new Map(manifest.icons.flatMap((item) =>
  "illustrationGroup" in item ? [[item.import.split(" ")[2], item] as const] : [],
));

function ScenePreview({ Picture, name }: { Picture: Glyph; name: string }) {
  const [play, setPlay] = useState(0);
  return (
    <button
      type="button"
      aria-label={`Replay ${name}`}
      className="focus-ring w-fit max-w-full rounded-small"
      onClick={() => setPlay(play + 1)}
    >
      <Picture key={play} className="w-40 max-w-full text-primary" animate={play ? "enter" : false} hover="self" />
    </button>
  );
}

type Glyph = (props: { className?: string; animate?: false | "enter"; hover?: "self" | "parent" }) => ReactNode;

function glyphs(module: Record<string, unknown>, suffix: string): [string, Glyph][] {
  return Object.entries(module)
    .filter(([name, value]) => name.endsWith(suffix) && name !== suffix && name !== `Animated${suffix}` && typeof value === "function")
    .sort(([left], [right]) => left.localeCompare(right)) as [string, Glyph][];
}

function Gallery({ scenes }: { scenes: boolean }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All");
  const items = scenes ? glyphs(illustrationModule, "Illustration") : glyphs(iconModule, "Icon");
  const matches = items.filter(([name]) =>
    (group === "All" || illustrationInfo.get(name)?.illustrationGroup === group) &&
    `${name} ${meanings.get(name)}`.toLowerCase().includes(query.trim().toLowerCase())
  );
  if (scenes) {
    const step = (name: string) => illustrationInfo.get(name)?.setupStep ?? Infinity;
    matches.sort(([a], [b]) => step(a) - step(b));
  }
  return (
    <Section
      title={scenes ? "Illustrations" : "Icons"}
      artwork={scenes
        ? <illustrationModule.IllustrationsHeaderIllustration className="w-32 max-w-1/3 text-primary" animate={false} hover="self" />
        : <illustrationModule.IconsHeaderIllustration className="w-32 max-w-1/3 text-primary" animate={false} hover="self" />}
    >
      {scenes ? (
        <>
          <p>Hover an illustration to preview its motion. Select it to replay the entrance.</p>
          <div role="group" aria-label="Illustration groups" className="flex flex-wrap gap-2">
            {["All", "Setup", "Empty states", "System status", "Shared", "Inventory"].map((label) => (
              <Button key={label} aria-pressed={group === label} variant={group === label ? "filled" : "tonal"} onClick={() => setGroup(label)}>
                {label}
              </Button>
            ))}
          </div>
        </>
      ) : <MotionPreview />}
      <label className="flex max-w-3xl flex-col gap-2 text-label-large">
        Find by name or meaning
        <input type="search" className="focus-ring rounded-small bg-surface-container p-3" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      {!matches.length && <p>No matching artwork.</p>}
      <div className="grid max-w-3xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {matches.map(([name, Picture]) => (
          <figure key={name} className="flex flex-col gap-2 rounded-medium bg-surface-container p-4">
            {scenes ? <ScenePreview name={name} Picture={Picture} /> : <Picture className="size-8 text-primary" animate={false} hover="parent" />}
            <figcaption className="text-body-small text-on-surface-variant">
              <span className="block break-words text-label-large text-on-surface">
                {illustrationInfo.get(name)?.setupStep && `${illustrationInfo.get(name)?.setupStep}. `}{name}
              </span>
              {meanings.get(name)}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

function ShowcasePage() {
  const signals = useMemo(() => [createSignal(-14), createSignal(-20), createSignal(-8), createSignal(-28)], []);
  const [scene, setScene] = useState("welcome");
  const [playing, setPlaying] = useState(false);
  const [recording, setRecording] = useState(false);
  const channels = signals.map((level, index) => ({
    id: `ch-${index + 1}`,
    name: ["Pulpit", "Aisle", "Boom", "Stream"][index] ?? "Channel",
    level,
    fader: -6,
    pan: 0,
    mute: false,
    solo: false,
  }));
  return (
    <Section title="Herald Mix">
      <SceneBar
        label="Service"
        selected={scene}
        onSelect={setScene}
        scenes={[
          { id: "welcome", label: "Welcome" },
          { id: "message", label: "Message" },
        ]}
      />
      <div className="flex flex-wrap items-center gap-3">
        <Transport label="Session transport" playing={playing} onPlayChange={setPlaying} onStop={() => setPlaying(false)} />
        <RecordControls label="Take" recording={recording} onRecordChange={setRecording} />
      </div>
      <StripBank
        label="Channels"
        groups={[{ id: "room", label: "Room", channels }]}
        onFaderLive={() => undefined}
        onFaderCommit={() => undefined}
        onPanLive={() => undefined}
        onPanCommit={() => undefined}
        onMuteChange={() => undefined}
        onSoloChange={() => undefined}
      />
      <DecisionReadout label="Decisions" speech="open" duck="music" ride="vocal" />
      <Timeline label="Session timeline" playhead={0.3} clips={[{ id: "talk", lane: "Talk", label: "Message", start: 0.2, end: 0.7 }]} />
    </Section>
  );
}

function InventoryPage() {
  return (
    <Section title="Inventory" artwork={<illustrationModule.HeroIllustration className="w-40 max-w-1/3 text-primary" animate={false} hover="self" idle />}>
      <pre className="max-w-3xl whitespace-pre-wrap text-body-small text-on-surface">{inventory}</pre>
    </Section>
  );
}

function TimelinePage() {
  return (
    <Section title="Timeline">
      <Timeline label="Session timeline" playhead={0.25} clips={[{ id: "talk", lane: "Talk", label: "Message", start: 0.2, end: 0.6 }]} onSelect={() => undefined} />
    </Section>
  );
}

function MonitorPage() {
  const [level, setLevel] = useState(-12);
  const [muted, setMuted] = useState(false);
  return (
    <Section title="Monitor">
      <MonitorControls label="Headphones" level={level} muted={muted} onLevelLive={setLevel} onLevelCommit={setLevel} onMutedChange={setMuted} onCalibrate={() => undefined} />
    </Section>
  );
}

function RoutingPage() {
  const [routes, setRoutes] = useState<RoutePoint[]>([]);
  return (
    <Section title="Routing">
      <RoutingMatrix
        label="Routes"
        sources={["Pulpit"]}
        destinations={["House"]}
        routes={routes}
        onToggle={(source, destination, routed) => {
          setRoutes((current) => (routed ? [...current, { source, destination }] : current.filter((route) => route.source !== source || route.destination !== destination)));
        }}
      />
    </Section>
  );
}

function ParameterPage() {
  const [value, setValue] = useState(-24);
  return (
    <Section title="Parameter">
      <ParameterRow label="Gate" value={`${value} dB`}>
        <ValueScrubField label="Gate amount" min={-60} max={0} step={1} unit="dB" value={value} onLive={setValue} onCommit={setValue} />
      </ParameterRow>
    </Section>
  );
}

function SplitButtonPage() {
  const [choice, setChoice] = useState("Ready");
  return (
    <Section title="Split button">
      <SplitButton label="Publish" onClick={() => setChoice("Published")} onSelect={setChoice} items={[{ value: "Duplicate", label: "Duplicate" }]} />
      <p className="text-body-medium text-on-surface-variant">{choice}</p>
    </Section>
  );
}

function IconButtonPage() {
  return (
    <Section title="Icon button">
      <div className="flex flex-wrap gap-3">
        <IconButton aria-label="Standard" icon={<Mark />} />
        <IconButton aria-label="Filled" variant="filled" icon={<Mark />} />
        <IconButton aria-label="Selected" selected selectedIcon={<Mark />} icon={<Mark />} />
        <IconButton aria-label="Disabled" disabled icon={<Mark />} />
      </div>
    </Section>
  );
}

function Mark() {
  return <span aria-hidden="true" className="size-5 rounded-full bg-current" />;
}
