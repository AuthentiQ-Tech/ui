type Axis = "left" | "top" | "right" | "bottom" | "width" | "height";
type Sample = {
  landmarks: Record<string, readonly Axis[]>;
  label: string;
  tolerance: number;
};

// Structural subset of Locator so consumers need no second Playwright installation.
export function checkLayout(options: {
  host: {
    evaluate(
      fn: (root: Element, options: Sample) => Promise<Record<string, number>>,
      options: Sample,
    ): Promise<Record<string, number>>;
  };
  widths: readonly number[];
  resize: (width: number) => Promise<void>;
  states: readonly { name: string; apply: () => Promise<void> }[];
  landmarks: Sample["landmarks"];
  tolerance?: number;
}): Promise<void>;
