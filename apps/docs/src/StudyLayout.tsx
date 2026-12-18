import { BackIcon, ChevronRightIcon, SearchIcon } from "@authentiq-tech/icons";
import { ScrollView, Button, IconButton, Switch, themeAttributes, type ThemeAttributeOptions } from "@authentiq-tech/web";
import type { ReactNode } from "react";

import { studies } from "./studyCatalog";

export interface StudyProps {
  theme: ThemeAttributeOptions;
  setTheme: (theme: ThemeAttributeOptions) => void;
  go: (path: string) => void;
  search: () => void;
}

export function StudyLayout({ slug, theme, setTheme, go, search, children }: StudyProps & {
  slug: keyof typeof studies;
  children: ReactNode;
}) {
  const { label: name, peer, peerLabel } = studies[slug];
  const navigate = (path: string) => () => go(path);
  return (
    <div {...themeAttributes(theme)} className="action-study bg-surface text-on-surface">
      <ScrollView key={slug} aria-label={name + " documentation"} className="h-dvh" viewportClassName="aq-doc-page">
        <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-8">
          <nav aria-label="Component review" className="flex flex-wrap items-center justify-between gap-3 py-5">
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="text" leadingIcon={<BackIcon/>} onClick={navigate("/")}>AuthentiQ UI</Button>
              <Button variant="text" onClick={navigate("/foundations/paper")}>Soft paper</Button>
              <Button variant="tonal" trailingIcon={<ChevronRightIcon/>} onClick={navigate("/components/" + peer)}>
                {peerLabel}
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
      </ScrollView>
    </div>
  );
}
