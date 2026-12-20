"use client";

import { useEffect } from "react";

/** Puts `className` on the body while an element matching `selector` crosses
 *  the horizontal line at `line` % of the viewport height. `among`: elements
 *  that slide over one another; only the one on top, the last, then counts. */
function watchLine(selector: string, line: number, className: string, among = selector) {
  const elements = [...document.querySelectorAll(among)];
  const crossing = new Set<Element>();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) crossing.add(target);
        else crossing.delete(target);
      }
      const top = elements.filter((element) => crossing.has(element)).at(-1);
      document.body.classList.toggle(className, Boolean(top?.matches(selector)));
    },
    { rootMargin: `-${line}% 0px -${100 - line}% 0px` },
  );
  elements.forEach((element) => observer.observe(element));
  return () => observer.disconnect();
}

/**
 * Altum's signature: the whole page goes black while the dark stretch fills
 * the middle of the screen, then white again. Only the body class changes
 * here; the colours move in globals.css. Without JavaScript the page stays
 * white.
 *
 * The logo inverts itself against black and white (blend mode), but over the
 * violet it would turn olive, and blue over the métiers' oranges: there it
 * stops blending, black on the light hero, white on the closing section and on
 * the métiers, heart included, then black on their bright feet and light cards.
 * The body starts with the hero's class.
 */
export function ModeShift() {
  useEffect(() => {
    const stops = [
      watchLine(".dark-stretch", 50, "mode-dark"),
      watchLine(".hero", 5, "header-hero"),
      watchLine(".sheets, .apart", 5, "header-metiers"),
      watchLine(".sheet-visual", 5, "header-bright", ".sheet-text, .sheet-visual"),
      watchLine(".closing", 5, "header-closing"),
    ];
    return () => stops.forEach((stop) => stop());
  }, []);
  return null;
}
