"use client";

import { useEffect, useRef } from "react";
import { RING } from "./content";
import "./hero-ring.css";

/** How far the ring keeps from the header and from the texts, in px. */
const MARGIN = 32;

/** The ring's radius, to the cards' centres, in card sides: their frames then
 *  keep a quarter of a side apart. */
const RADIUS = 1.3;

/** How far a turning frame reaches from its centre, in sides: half its
 *  diagonal, less what its rounded corners (28 %, hero-ring.css) cut off. */
const REACH = Math.SQRT1_2 - 0.28 * (Math.SQRT2 - 1);

/** A card's side, in px: at most, under which the cards keep their title
 *  only, and under which the ring goes, its titles under 10.4 px. */
const SIDE = { max: 160, small: 120, least: 80 };

/** Each frame turns with the ring, this much off its own radius: the offset
 *  that keeps neighbours furthest apart, in degrees. */
const TILT = 30;

/** The ring of header 03, in the empty top of the hero. */
function spin(box: HTMLElement) {
  const hero = box.parentElement!;
  const header = document.querySelector(".header-logo")!;
  const texts = [".hero-words", ".hero-side"].map((selector) => hero.querySelector(selector)!);
  const cards = [...box.querySelectorAll<HTMLElement>(".ring-card")];

  let size = 0;
  let side = 0;
  let radius = 0;
  let turn = 0;

  /** The largest square between the header and the texts, centred in both
   *  directions. The header is fixed and the hero starts the page: its bottom
   *  is the same distance from the hero's top whatever the scroll. */
  function resize() {
    const { top: start, width } = hero.getBoundingClientRect();
    const above = header.getBoundingClientRect().bottom + MARGIN;
    const below = Math.min(...texts.map((text) => text.getBoundingClientRect().top)) - start - MARGIN;
    size = Math.max(0, Math.min(below - above, width - 2 * MARGIN));
    side = Math.min(size / (2 * (RADIUS + REACH)), SIDE.max);
    radius = size / 2 - REACH * side;
    box.style.cssText = `left: ${(width - size) / 2}px; top: ${(above + below - size) / 2}px; width: ${size}px; height: ${size}px; --side: ${side}px`;
    box.hidden = side < SIDE.least;
    box.toggleAttribute("data-small", side < SIDE.small);
    draw();
  }

  /** The cards on the circle, the first one at the top, their frames turned
   *  with it and their texts upright. */
  function draw() {
    cards.forEach((card, index) => {
      const angle = turn + (index * 360) / cards.length - 90;
      const x = size / 2 + radius * Math.cos((angle * Math.PI) / 180) - side / 2;
      const y = size / 2 + radius * Math.sin((angle * Math.PI) / 180) - side / 2;
      card.style.translate = `${x}px ${y}px`;
      card.style.setProperty("--turn", `${angle + TILT}deg`);
    });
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
  return (
    <div className="hero-ring" ref={box} aria-hidden="true">
      {RING.map(({ title, text }) => (
        <div className="ring-card" key={title}>
          <p className="ring-title">{title}</p>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}
