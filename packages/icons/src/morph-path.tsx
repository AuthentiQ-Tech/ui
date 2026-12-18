import { useLayoutEffect, useRef, type SVGProps } from "react";

/** WebKit can animate SVG geometry even where it cannot transition the CSS d property. */
export function MorphPath({ d, ...props }: SVGProps<SVGPathElement> & { d: string }) {
  const element = useRef<SVGPathElement>(null);
  const previous = useRef(d);
  useLayoutEffect(() => {
    const path = element.current;
    const from = previous.current;
    previous.current = d;
    if (!path || from === d || globalThis.CSS?.supports("d", 'path("M0 0 L1 1")')) return;
    const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!media || media.matches) return;

    const animation = document.createElementNS("http://www.w3.org/2000/svg", "animate");
    if (!animation.beginElement) return;
    const duration = getComputedStyle(path).getPropertyValue("--md-sys-motion-default-spatial-duration").trim();
    animation.setAttribute("attributeName", "d");
    animation.setAttribute("from", from);
    animation.setAttribute("to", d);
    animation.setAttribute("dur", duration || "350ms");
    animation.setAttribute("begin", "indefinite");
    path.append(animation);
    animation.beginElement();
    const stop = () => animation.remove();
    media.addEventListener("change", stop);
    return () => {
      media.removeEventListener("change", stop);
      stop();
    };
  }, [d]);

  return <path {...props} d={d} ref={element} />;
}
