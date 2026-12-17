import { Button } from "../../src/components/button";

export function DestructiveButton() {
  return (
    <Button className="bg-error text-on-error" variant="filled">
      Delete take
    </Button>
  );
}
