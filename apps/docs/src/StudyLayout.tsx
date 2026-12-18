import { BackIcon, ChevronRightIcon, SearchIcon } from "@authentiq-tech/icons";
import { Button, IconButton, Switch, themeAttributes, type ThemeAttributeOptions } from "@authentiq-tech/web";
import type { ReactNode } from "react";

const labels = {"empty-state":"EmptyState", "file-drop":"FileDrop", list:"List", "data-table":"DataTable", slider: "Slider", stepper: "Stepper", select: "Select", combobox: "Combobox", "text-field": "TextField", "number-field": "NumberField", tooltip: "Tooltip", kbd: "Kbd", badge: "Badge", "status-indicator": "StatusIndicator", switch: "Switch", chip: "Chip", checkbox: "Checkbox", "radio-group": "RadioGroup", card: "Card", divider: "Divider", "split-button": "SplitButton", menu: "Menu", button: "Button", "icon-button": "IconButton", ripple: "Ripple", fab: "FAB", "button-group": "ButtonGroup", "segmented-button": "SegmentedButton"};
const peers = {"empty-state":"file-drop", "file-drop":"empty-state", list:"data-table", "data-table":"list", slider: "stepper", stepper: "slider", select: "combobox", combobox: "select", "text-field": "number-field", "number-field": "text-field", tooltip: "kbd", kbd: "tooltip", badge: "status-indicator", "status-indicator": "badge", switch: "chip", chip: "switch", checkbox: "radio-group", "radio-group": "checkbox", card: "divider", divider: "card", "split-button": "menu", menu: "split-button", button: "icon-button", "icon-button": "button", ripple: "fab", fab: "ripple", "button-group": "segmented-button", "segmented-button": "button-group"} as const;

export interface StudyProps {
  theme: ThemeAttributeOptions;
  setTheme: (theme: ThemeAttributeOptions) => void;
  go: (path: string) => void;
  search: () => void;
}

export function StudyLayout({ slug, theme, setTheme, go, search, children }: StudyProps & {
  slug: keyof typeof labels;
  children: ReactNode;
}) {
  const name = labels[slug];
  const peer = peers[slug];
  const navigate = (path: string) => () => { go(path); window.scrollTo(0, 0); };
  return (
    <div {...themeAttributes(theme)} className="action-study min-h-screen bg-surface text-on-surface">
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-8">
        <nav aria-label="Component review" className="flex flex-wrap items-center justify-between gap-3 py-5">
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="text" leadingIcon={<BackIcon/>} onClick={navigate("/")}>AuthentiQ UI</Button>
            <Button variant="text" onClick={navigate("/foundations/paper")}>Soft paper</Button>
            <Button variant="tonal" trailingIcon={<ChevronRightIcon/>} onClick={navigate("/components/" + peer)}>
              {labels[peer]}
            </Button>
            <IconButton icon={<SearchIcon/>} aria-label="Search pages" onClick={search}/>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Switch checked={theme.mode === "dark"} onChange={e => setTheme({...theme, mode: e.target.checked ? "dark" : "light"})}>Dark</Switch>
            <Switch checked={theme.contrast === "high"} onChange={e => setTheme({...theme, contrast: e.target.checked ? "high" : "standard"})}>High contrast</Switch>
          </div>
        </nav>
        <main className="flex flex-col gap-9">
          {children}
          <footer className="flex flex-wrap items-center justify-between gap-4">
            <Switch checked={theme.theme === "herald-mix"} onChange={e => setTheme({...theme, theme:e.target.checked ? "herald-mix" : "default"})}>Herald Mix theme</Switch>
            <a className="focus-ring text-label-large text-primary underline" href={import.meta.env.DEV ? new URL(`../../../packages/web/dist/docs/components/${slug}.md`, import.meta.url).href : import.meta.env.BASE_URL + "components/" + slug + "/index.md"}>Read {name} props and specifications</a>
          </footer>
        </main>
      </div>
    </div>
  );
}
