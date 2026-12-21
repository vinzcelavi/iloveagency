"use client";

import { useEffect } from "react";

/**
 * Sets `data-playing` on each drawing of the métier blocks while it is on
 * screen, and takes it off when it leaves: it only moves meanwhile, and starts
 * over at each entry (sheet-illustrations.css), so "Avec nous" is first seen on
 * its result however slowly the page is scrolled. Its block must be on screen
 * too: a block covered by the next one, which the scroll effect leaves in
 * place, stops. The articles are watched for that rather than their sheets,
 * which the effect moves: an article leaves the screen when its sheet is
 * covered. Without the attribute, as without JavaScript, the drawings show
 * their last picture.
 */
export function PlayOnScreen() {
  useEffect(() => {
    const blocks = new Set<Element>();
    const pictures = new Set<Element>();
    const update = (picture: Element) =>
      picture.toggleAttribute("data-playing", pictures.has(picture) && blocks.has(picture.closest(".sheets > article, .apart")!));

    const blockObserver = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) blocks.add(target);
        else blocks.delete(target);
        target.querySelectorAll(".sheet-picture").forEach(update);
      }
    });
    const pictureObserver = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) pictures.add(target);
        else pictures.delete(target);
        update(target);
      }
    });
    document.querySelectorAll(".sheets > article, .apart").forEach((block) => blockObserver.observe(block));
    document.querySelectorAll(".sheet-picture").forEach((picture) => pictureObserver.observe(picture));
    return () => {
      blockObserver.disconnect();
      pictureObserver.disconnect();
    };
  }, []);
  return null;
}
