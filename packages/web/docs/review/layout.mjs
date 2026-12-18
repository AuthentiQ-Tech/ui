// Portable Playwright check. Pass a locator for a real host, never a screenshot.
export async function checkLayout({ host, widths, resize, states, landmarks, tolerance = 0.5 }) {
  if (!widths.length || states.length < 2 || !Object.keys(landmarks).length) {
    throw new Error("Provide widths, at least two states and a fixed landmark");
  }
  const axes = ["left", "top", "right", "bottom", "width", "height"];
  for (const [selector, keys] of Object.entries(landmarks)) {
    if (!selector || !keys.length || keys.some(key => !axes.includes(key))) {
      throw new Error("Invalid layout landmark " + selector);
    }
  }
  if (!Number.isFinite(tolerance) || tolerance < 0) throw new Error("Invalid pixel tolerance");
  for (const width of widths) {
    await resize(width);
    let baseline;
    for (const { name, apply } of states) {
      await apply();
      const label = width + "px · " + name;
      const sample = await host.evaluate(async (root, { landmarks, label, tolerance }) => {
        await document.fonts.ready;
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        const box = root.getBoundingClientRect();
        if (!box.width || !box.height) throw new Error(label + " · empty host");
        if (root.scrollWidth > root.clientWidth + 1) {
          throw new Error(label + " · host overflows by " + (root.scrollWidth - root.clientWidth) + "px");
        }
        const values = {};
        for (const [selector, keys] of Object.entries(landmarks)) {
          const nodes = [...root.querySelectorAll(selector)];
          if (!nodes.length) throw new Error(label + " · missing " + selector);
          nodes.forEach((node, index) => {
            const rect = node.getBoundingClientRect();
            const id = selector + "[" + index + "]";
            if (!rect.width || !rect.height || rect.left < box.left - tolerance ||
                rect.right > box.right + tolerance || rect.top < box.top - tolerance ||
                rect.bottom > box.bottom + tolerance) {
              throw new Error(label + " · " + id + " is empty or outside its host");
            }
            for (const key of keys) {
              const origin = key === "left" || key === "right" ? box.left
                : key === "top" || key === "bottom" ? box.top : 0;
              values[id + "." + key] = rect[key] - origin;
            }
          });
        }
        return values;
      }, { landmarks, label, tolerance });
      baseline ??= sample;
      for (const key of new Set([...Object.keys(baseline), ...Object.keys(sample)])) {
        if (!(key in baseline) || !(key in sample) || Math.abs(sample[key] - baseline[key]) > tolerance) {
          throw new Error(label + " · " + key + " changed from " + baseline[key] + " to " + sample[key] +
            " relative to " + states[0].name);
        }
      }
    }
  }
}
