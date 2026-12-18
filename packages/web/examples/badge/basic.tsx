import { Badge } from "../../src/components/badge";

export function BasicBadge() {
  return (
    <span className="inline-flex items-center gap-2 text-body-medium">
      Alerts
      <Badge count={3} />
    </span>
  );
}

export function Underruns({ total }: { total: number }) {
  return <Badge animate={false} tone={total > 0 ? "error" : "neutral"}>{`${total} underruns`}</Badge>;
}
