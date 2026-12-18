import { Card } from "../../src/components/card";

export function BasicCard() {
  return (
    <Card variant="elevated" size="sm">
      <p className="text-title-medium">Session</p>
      <p className="text-body-medium text-on-surface-variant">Sunday mix</p>
    </Card>
  );
}
