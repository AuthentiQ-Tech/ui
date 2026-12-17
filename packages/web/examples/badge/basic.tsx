import { Badge } from "../../src/components/badge";

export function BasicBadge() {
  return (
    <span className="inline-flex items-center gap-2 text-body-medium">
      Alerts
      <Badge count={3} />
    </span>
  );
}
