const themeAttributes = ["data-theme", "data-mode", "data-contrast"] as const;

export interface CanvasTheme {
  /** Resolved `--md-sys-color-<role>` for the themed element. */
  color(role: string): string;
  destroy(): void;
}

/**
 * Reads M3 color roles from computed styles and re-reads them when the theme,
 * mode, or contrast attribute changes on this element or an ancestor.
 */
export function createCanvasTheme(el: HTMLElement, onChange?: () => void): CanvasTheme {
  let style = getComputedStyle(el);
  const refresh = () => {
    style = getComputedStyle(el);
    onChange?.();
  };
  const observer = new MutationObserver(refresh);
  let node: HTMLElement | null = el;
  while (node) {
    observer.observe(node, { attributes: true, attributeFilter: [...themeAttributes] });
    node = node.parentElement;
  }
  return {
    color(role) {
      return style.getPropertyValue(`--md-sys-color-${role}`).trim();
    },
    destroy() {
      observer.disconnect();
    },
  };
}

/** Sizes a canvas for the current device pixel ratio and returns a transformed context. */
export function sizeCanvas(canvas: HTMLCanvasElement, cssWidth: number, cssHeight: number): CanvasRenderingContext2D | null {
  const ratio = window.devicePixelRatio || 1;
  const width = Math.max(1, Math.round(cssWidth * ratio));
  const height = Math.max(1, Math.round(cssHeight * ratio));
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return null;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  return context;
}

/** Calls back with the canvas content box whenever it resizes. */
export function observeCanvasSize(canvas: HTMLElement, onSize: (width: number, height: number) => void): () => void {
  const observer = new ResizeObserver((entries) => {
    const box = entries[0]?.contentRect;
    if (!box) return;
    onSize(box.width, box.height);
  });
  observer.observe(canvas);
  return () => observer.disconnect();
}
