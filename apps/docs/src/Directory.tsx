import { SearchIcon } from "@authentiq-tech/icons";
import { Button, Card, ScrollView, TextField } from "@authentiq-tech/web";
import { useLayoutEffect, useRef, useState } from "react";

type Entry = { slug: string; name: string; category: string; when: string };
declare const __DIRECTORY__: { version: string; components: Entry[] };
export const catalog = __DIRECTORY__;

const sectionNames: Record<string, string> = {
  actions: "Actions", inputs: "Inputs", navigation: "Navigation", overlays: "Overlays",
  selection: "Labels & status", communication: "Feedback", containment: "Content",
  layout: "Layout", audio: "Pro audio",
};
const groups = new Map<string, Entry[]>();
for (const item of catalog.components) {
  groups.set(item.category, [...(groups.get(item.category) ?? []), item]);
}
const normalize = (text: string) => text.toLowerCase().replace(/[\s-]/g, "");

export function Directory({ search }: { search: string }) {
  const [query, setQuery] = useState<string>(() => window.history.state?.directoryQuery ?? "");
  const results = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    window.history.replaceState({ ...window.history.state, directoryQuery: query }, "");
    if (query) results.current?.querySelector("a, [role=status]:not(.sr-only)")?.scrollIntoView({ block: "nearest" });
  }, [query]);
  useLayoutEffect(() => {
    if (window.history.state?.directoryQuery) results.current?.querySelector("a")?.focus({ preventScroll: true });
  }, []);
  const term = normalize(query);
  const sections = [...groups].sort(([a], [b]) => Object.keys(sectionNames).indexOf(a) - Object.keys(sectionNames).indexOf(b)).map(([category, entries]) => ({
    name: sectionNames[category] ?? category,
    entries: entries.filter(item => normalize([item.name, item.when, category, sectionNames[category]].join(" ")).includes(term)),
  })).filter(section => section.entries.length);
  const count = sections.reduce((n, group) => n + group.entries.length, 0);
  const href = (slug: string) => import.meta.env.BASE_URL + slug + "/" + search;
  return (
    <div className="mx-auto flex w-full max-w-xl lg:max-w-6xl flex-col gap-8 pb-12">
      <div className="paper-scene directory-scene rounded-extra-large p-3 sm:p-8">
        <Card variant="paper" className="flex max-w-md flex-col items-start gap-3 rounded-large p-5 sm:p-7">
          <p className="text-label-large text-primary">Material 3 Expressive · v{catalog.version}</p>
          <h1 className="text-headline-large sm:text-display-small">AuthentiQ UI</h1>
          <p className="text-body-large text-on-surface-variant">React components for everyday tasks and professional audio.</p>
          <div className="flex flex-wrap gap-2 pt-1">
            <Button asChild><a href={href("showcase")}>Try console</a></Button>
            <Button asChild variant="tonal"><a href={href("foundations/paper")}>Soft paper</a></Button>
          </div>
        </Card>
      </div>
      <section ref={results} aria-label="Component directory" className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-headline-medium">Components</h2>
          <TextField className="w-full max-w-sm" label="Find a component" leading={<SearchIcon/>}
            value={query} onChange={event => setQuery(event.target.value)} clearable/>
        </div>
        <p role="status" className={sections.length ? "sr-only" : "text-body-large"}>
          {sections.length ? count + (count === 1 ? " result" : " results") : "No matches. Try a task like “gain” or clear the search."}
        </p>
        {sections.map(group => (
          <section key={group.name} className="flex flex-col gap-2">
            <h3 className="text-title-medium text-primary">{group.name}</h3>
            <div className="grid gap-2 directory-grid">
              {group.entries.map(item => (
                <a key={item.slug} href={href("components/" + item.slug)}
                  className="focus-ring state-layer relative flex min-w-0 scroll-mb-4 flex-col gap-1 rounded-medium bg-surface-container-low p-4 text-on-surface wrap-anywhere">
                  <span className="text-title-small">{item.name}</span>
                  <span className="text-body-medium text-on-surface-variant">{item.when}</span>
                </a>
              ))}
            </div>
          </section>
        ))}
      </section>
      <section className="flex min-w-0 flex-col gap-3">
        <h2 className="text-headline-small">Get started</h2>
        <p className="text-body-large">Add the packages to a React 19 project with Tailwind CSS 4.1 or later.</p>
        <ScrollView axis="horizontal" aria-label="Install packages" className="rounded-medium bg-surface-container">
          <pre className="w-max p-4 pb-6 text-body-medium">pnpm add @authentiq-tech/web @authentiq-tech/icons</pre>
        </ScrollView>
        <div className="flex flex-wrap gap-4 text-label-large text-primary underline">
          <a className="focus-ring" href="https://github.com/AuthentiQ-Tech/ui#installation">Setup guide</a>
          <a className="focus-ring" href={href("icons")}>Icons</a>
          <a className="focus-ring" href={href("illustrations")}>Illustrations</a>
          <a className="focus-ring" href="https://github.com/AuthentiQ-Tech/ui/blob/main/packages/web/docs/creation.md">Creation guide</a>
        </div>
      </section>
    </div>
  );
}
