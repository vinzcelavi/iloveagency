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
 *
 * The header inverts itself against black and white (blend mode), but white
 * on violet would turn olive: it stops blending over the violet grounds.
 */
export function ModeShift() {
  useEffect(() => {
    const stopMode = watchLine(".dark-stretch", 50, "mode-dark");
    const stopHeader = watchLine(".violet", 5, "header-plain");
    return () => {
      stopMode();
      stopHeader();
    };
  }, []);
  return null;
}
