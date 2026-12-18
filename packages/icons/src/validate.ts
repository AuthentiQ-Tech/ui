/** Rejects SVG that breaks the 24 grid, the tone rules, or React Native safety. */

export interface SvgElement {
  name: string;
  attributes: Record<string, string>;
}

const allowedChild = new Set(["rect", "circle", "path", "line", "ellipse"]);
const toneClass = new Set(["tone-1", "tone-2"]);

function attributes(source: string): Record<string, string> {
  const attributes: Record<string, string> = {};
  for (const match of source.matchAll(/([\w:-]+)="([^"]*)"/g)) {
    const name = match[1];
    const value = match[2];
    if (name && value !== undefined) attributes[name] = value;
  }
  return attributes;
}

export function svgElements(svg: string): SvgElement[] {
  return [...svg.matchAll(/<([a-zA-Z]+)([^>]*)>/g)].map((match) => ({
    name: match[1] ?? "",
    attributes: attributes(match[2] ?? ""),
  }));
}

function insideLiveArea(element: SvgElement, issues: string[]) {
  const { attributes: attrs, name } = element;
  const number = (key: string) => (attrs[key] !== undefined ? Number(attrs[key]) : undefined);
  const x = number("x") ?? number("cx") ?? number("x1");
  const y = number("y") ?? number("cy") ?? number("y1");
  const width = number("width") ?? (number("r") !== undefined ? Number(attrs.r) * 2 : undefined);
  const height = number("height") ?? (number("r") !== undefined ? Number(attrs.r) * 2 : undefined);
  if (x === undefined || y === undefined || width === undefined || height === undefined) return;
  const right = name === "circle" || name === "ellipse" ? x + width / 2 : x + width;
  const bottom = name === "circle" || name === "ellipse" ? y + height / 2 : y + height;
  const left = name === "circle" || name === "ellipse" ? x - width / 2 : x;
  const top = name === "circle" || name === "ellipse" ? y - height / 2 : y;
  if (left < 2 || top < 2 || right > 22 || bottom > 22) issues.push(`${name} leaves the 20×20 live area`);
}

export function iconIssues(svg: string): string[] {
  const issues: string[] = [];
  if (!svg.includes('viewBox="0 0 24 24"')) issues.push("viewBox must be 0 0 24 24");
  if (/<script|<foreignObject|<text[\s>]|<image[\s>]|<style[\s>]/i.test(svg)) issues.push("SVG contains text, script, style, image, or foreignObject");
  if (/\b(?:filter|transform|id|href|xlink:href)\s*=/.test(svg)) issues.push("SVG contains filter, transform, id, or an external reference");
  if (/#[0-9a-fA-F]{3,8}\b/.test(svg)) issues.push("SVG contains a raw color");

  const elements = svgElements(svg);
  const weights = new Set(elements.map(({ attributes }) => attributes["stroke-width"]).filter(Boolean));
  if (weights.size > 1) issues.push("use one stroke weight per drawing");
  const root = elements[0];
  if (!root || root.name !== "svg") issues.push("root element must be svg");
  for (const element of elements.slice(1)) {
    if (!allowedChild.has(element.name)) {
      issues.push(`${element.name} is not a supported shape`);
      continue;
    }
    if (element.attributes.class !== "tone-1") issues.push("icons must use tone-1");
    if (!element.attributes["data-part"]) issues.push("name each icon part with data-part");
    const filled = element.attributes.fill === "currentColor" && element.attributes.stroke === "none";
    const stroked = element.attributes.fill === "none" && element.attributes.stroke === "currentColor";
    if (!filled && !stroked) issues.push("use a currentColor stroke or solid fill");
    if (!filled && element.attributes["stroke-width"] !== "1.5") issues.push("stroke must be 1.5");
    if (stroked && (element.attributes["stroke-linecap"] !== "round" || element.attributes["stroke-linejoin"] !== "round")) {
      issues.push("caps and joins must be round");
    }
    insideLiveArea(element, issues);
  }
  return issues;
}

function insideFrame(element: SvgElement, issues: string[], rightEdge: number, bottomEdge: number) {
  const { attributes: attrs, name } = element;
  const number = (key: string) => (attrs[key] !== undefined ? Number(attrs[key]) : undefined);
  const x = number("x") ?? number("cx") ?? number("x1");
  const y = number("y") ?? number("cy") ?? number("y1");
  const width = number("width") ?? (number("r") !== undefined ? Number(attrs.r) * 2 : undefined);
  const height = number("height") ?? (number("r") !== undefined ? Number(attrs.r) * 2 : undefined);
  if (x === undefined || y === undefined || width === undefined || height === undefined) return;
  const right = name === "circle" || name === "ellipse" ? x + width / 2 : x + width;
  const bottom = name === "circle" || name === "ellipse" ? y + height / 2 : y + height;
  const left = name === "circle" || name === "ellipse" ? x - width / 2 : x;
  const top = name === "circle" || name === "ellipse" ? y - height / 2 : y;
  if (left < 16 || top < 16 || right > rightEdge || bottom > bottomEdge) issues.push(`${name} leaves the illustration frame`);
}

/** Larger canvas. Same two tones, stroke 10, no text. */
export function illustrationIssues(svg: string): string[] {
  const issues: string[] = [];
  if (!svg.includes('viewBox="0 0 320 240"')) issues.push("viewBox must be 0 0 320 240");
  if (/<script|<foreignObject|<text[\s>]|<image[\s>]|<style[\s>]/i.test(svg)) issues.push("SVG contains text, script, style, image, or foreignObject");
  if (/\b(?:filter|transform|id|href|xlink:href)\s*=/.test(svg)) issues.push("SVG contains filter, transform, id, or an external reference");
  if (/#[0-9a-fA-F]{3,8}\b/.test(svg)) issues.push("SVG contains a raw color");
  const elements = svgElements(svg);
  const weights = new Set(elements.map(({ attributes }) => attributes["stroke-width"]).filter(Boolean));
  if (weights.size > 1) issues.push("use one stroke weight per drawing");
  if (elements[0]?.name !== "svg") issues.push("root element must be svg");
  if (elements[0]?.attributes["data-animate"] !== "enter") issues.push("illustration must declare an enter sequence");
  for (const element of elements.slice(1)) {
    if (!allowedChild.has(element.name)) {
      issues.push(`${element.name} is not a supported shape`);
      continue;
    }
    const tone = element.attributes.class;
    if (!tone || !toneClass.has(tone)) issues.push(`${element.name} must use class tone-1 or tone-2`);
    if (tone === "tone-2" && element.attributes.stroke !== "none") issues.push("tone-2 must be a fill, not a stroke");
    if (tone === "tone-2" && (element.attributes.fill === "none" || element.attributes.fill === undefined)) issues.push("tone-2 must have a fill");
    if (!element.attributes["data-part"]) issues.push("name each illustration part with data-part");
    if (element.attributes.stroke !== "none" && element.attributes["stroke-width"] !== "10") {
      issues.push("illustration stroke must be 10");
    }
    if (tone === "tone-1") {
      const filled = element.attributes.fill === "currentColor" && element.attributes.stroke === "none";
      const stroked = element.attributes.fill === "none";
      if (!filled && !stroked) issues.push("tone-1 must be a stroke or a solid fill");
      if (stroked && (element.attributes["stroke-linecap"] !== "round" || element.attributes["stroke-linejoin"] !== "round")) {
        issues.push("caps and joins must be round");
      }
    }
    insideFrame(element, issues, 304, 224);
  }
  return issues;
}
