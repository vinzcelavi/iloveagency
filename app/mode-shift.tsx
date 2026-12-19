"use client";

import { useEffect } from "react";

/** Puts `className` on the body while an element matching `selector` crosses
 *  the horizontal line at `line` % of the viewport height. */
function watchLine(selector: string, line: number, className: string) {
  const crossing = new Set<Element>();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) crossing.add(target);
        else crossing.delete(target);
      }
      document.body.classList.toggle(className, crossing.size > 0);
    },
    { rootMargin: `-${line}% 0px -${100 - line}% 0px` },
  );
  document.querySelectorAll(selector).forEach((element) => observer.observe(element));
  return () => observer.disconnect();
}

/**
 * Altum's signature: the whole page goes black while the dark stretch fills
 * the middle of the screen, then white again. Only the body class changes
 * here; the colours move in globals.css. Without JavaScript the page stays
 * white.
 */
export function ModeShift() {
  useEffect(() => watchLine(".dark-stretch", 50, "mode-dark"), []);
  return null;
}
