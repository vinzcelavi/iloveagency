"use client";

import { useEffect } from "react";

/** Puts `className` on the body while an element matching `selector` crosses
 *  the horizontal line at `line` % of the viewport height. Only its left end
 *  counts, where the logo is: a card in the middle of a wide screen is not under
 *  it. `among`: elements that slide over one another; only the one on top, the
 *  last still visible, then counts. */
function watchLine(selector: string, line: number, className: string, among = selector) {
  const elements = [...document.querySelectorAll(among)];
  const crossing = new Set<Element>();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) crossing.add(target);
        else crossing.delete(target);
      }
      // Safari before 17.4 has no checkVisibility, nor the scroll effect that hides them.
      const top = elements
        .filter((element) => crossing.has(element) && element.checkVisibility?.({ checkOpacity: true }) !== false)
        .at(-1);
      document.body.classList.toggle(className, Boolean(top?.matches(selector)));
    },
    { rootMargin: `-${line}% -88% -${100 - line}% 0px` },
  );
  elements.forEach((element) => observer.observe(element));
  return () => observer.disconnect();
}

/* What is too light for a white logo: the blocks' feet, except the violet one,
   their cards and the team's pills. They may all lie over a block's text part. */
const LIGHT = ".sheet-visual:not(.ground-outils > *), .example, .team-pills";
const PARTS = ".sheet-text, .sheet-visual, .example, .team-pills";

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
    const logo = document.querySelector(".header-logo")!.getBoundingClientRect();
    const line = Math.round(((logo.top + logo.height / 2) / innerHeight) * 100);
    const stops = [
      watchLine(".dark-stretch", 50, "mode-dark"),
      watchLine(".hero", line, "header-hero"),
      watchLine(".sheets, .apart", line, "header-metiers"),
      watchLine(LIGHT, line, "header-bright", PARTS),
      watchLine(".closing", line, "header-closing"),
    ];
    return () => stops.forEach((stop) => stop());
  }, []);
  return null;
}
