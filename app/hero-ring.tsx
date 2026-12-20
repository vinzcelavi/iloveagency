"use client";

import { useEffect, useRef } from "react";
import "./hero-ring.css";

/** How far the ring keeps from the header and from the texts, in px. */
const MARGIN = 32;

/** The ring of header 03, in the empty top of the hero. */
function spin(box: HTMLElement) {
  const hero = box.parentElement!;
  const header = document.querySelector(".header-logo")!;
  const texts = [".hero-words", ".hero-side"].map((selector) => hero.querySelector(selector)!);

  /** The largest square between the header and the texts, centred in both
   *  directions. The header is fixed and the hero starts the page: its bottom
   *  is the same distance from the hero's top whatever the scroll. */
  function resize() {
    const { top: start, width } = hero.getBoundingClientRect();
    const above = header.getBoundingClientRect().bottom + MARGIN;
    const below = Math.min(...texts.map((text) => text.getBoundingClientRect().top)) - start - MARGIN;
    const side = Math.max(0, Math.min(below - above, width - 2 * MARGIN));
    box.style.cssText = `left: ${(width - side) / 2}px; top: ${(above + below - side) / 2}px; width: ${side}px; height: ${side}px`;
  }

  const sizes = new ResizeObserver(resize);

  function stop() {
    sizes.disconnect();
    window.removeEventListener("resize", resize);
    delete box.dataset.ready;
  }

  resize();
  box.dataset.ready = "";
  for (const element of [hero, ...hero.children]) if (element !== box) sizes.observe(element);
  window.addEventListener("resize", resize);
  return stop;
}

export function HeroRing() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let stop: (() => void) | undefined;
    const start = () => {
      stop = spin(box.current!);
    };
    // Never before the page itself.
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      stop?.();
    };
  }, []);
  return <div className="hero-ring" ref={box} aria-hidden="true" />;
}
