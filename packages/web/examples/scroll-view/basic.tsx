import { useRef } from "react";
import { Button } from "../../src/components/button";
import { ScrollView } from "../../src/components/scroll-view";

export function BasicScrollView() {
  const viewport = useRef<HTMLDivElement>(null);
  return (
    <>
      <ScrollView ref={viewport} aria-label="Input channels" className="h-48 rounded-large" contentClassName="p-6">
        {Array.from({ length: 24 }, (_, i) => <p key={i}>Input {i + 1}</p>)}
      </ScrollView>
      <Button onClick={() => viewport.current?.scrollTo({ top: 0 })}>First input</Button>
    </>
  );
}
