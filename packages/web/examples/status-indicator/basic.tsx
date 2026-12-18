import { StatusIndicator } from "../../src/components/status-indicator";

export function BasicStatusIndicator() {
  return <StatusIndicator status="success">Connected</StatusIndicator>;
}

export function Speech({ active }: { active: boolean }) {
  return (
    <StatusIndicator variant="tonal" size="sm" animate={false} status={active ? "info" : "neutral"}>
      {active ? "Speech active" : "Speech idle"}
    </StatusIndicator>
  );
}
