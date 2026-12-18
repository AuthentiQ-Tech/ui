import { useState, type ReactNode } from "react";
import { ScrollView } from "../../src/components/scroll-view";
import { TopAppBar } from "../../src/components/top-app-bar";

export function SessionShell({ children }: { children: ReactNode }) {
  const [raised, setRaised] = useState(false);
  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <TopAppBar className="shrink-0" title="Session" scrolled={raised}/>
      <ScrollView className="flex-1" contentClassName="p-6" aria-label="Session"
        onScroll={event => setRaised(event.currentTarget.scrollTop > 0)}>
        {children}
      </ScrollView>
    </div>
  );
}
