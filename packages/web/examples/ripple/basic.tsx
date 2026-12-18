import { Ripple } from "../../src/components/ripple";

// Inside a new library control. Button, IconButton and Fab already include Ripple.
export function BasicRipple() {
  return (
    <button type="button" className="state-layer focus-ring rounded-large bg-primary-container px-6 py-4 text-label-large text-on-primary-container">
      <Ripple />
      Press anywhere
    </button>
  );
}
