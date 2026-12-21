"use client";

import { useEffect } from "react";

/**
 * Sets `data-playing` on each métier block while a pixel of it is on screen,
 * and takes it off when the block leaves: its drawings only move meanwhile, and
 * start over at each entry (sheet-illustrations.css). Without the attribute,
 * as without JavaScript, they show their last picture. The articles are
 * watched rather than their sheets, which the scroll effect moves: an article
 * leaves the screen when its sheet is covered by the next one.
 */
export function PlayOnScreen() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) target.toggleAttribute("data-playing", isIntersecting);
    });
    document.querySelectorAll(".sheets > article, .apart").forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, []);
  return null;
}
